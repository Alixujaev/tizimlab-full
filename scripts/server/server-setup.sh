#!/usr/bin/env bash
# TizimLab — yangi Ubuntu 24.04 serverni noldan tayyorlash (Docker'siz: Node 24 + PostgreSQL 16 + pgvector + nginx + pm2).
# Ishga tushirish (root sifatida, bir marta):
#   DOMAIN=lab.tizimlab.uz EMAIL=admin@example.com bash server-setup.sh
# Skript qayta yurgizilsa xavfsiz (idempotent): mavjud foydalanuvchi/baza/konfig qayta yaratilmaydi.
# Sirlar (backend/.env) skriptga YOZILMAYDI — oxirida qo'lda to'ldiriladi (docs/ops/SERVER_SETUP.md).
set -euo pipefail

DOMAIN="${DOMAIN:?DOMAIN berilishi shart, masalan lab.tizimlab.uz}"
EMAIL="${EMAIL:?EMAIL berilishi shart (LetsEncrypt xabarlari uchun)}"
APP_USER="${APP_USER:-tizimlab}"
APP_DIR="/home/${APP_USER}/tizimlab"
REPO_URL="${REPO_URL:-https://github.com/Alixujaev/tizimlab-full.git}"
DB_NAME="${DB_NAME:-tizimlab}"
DB_USER="${DB_USER:-tizimlab}"
PG_VERSION=16
NODE_MAJOR=24

[ "$(id -u)" -eq 0 ] || { echo "root sifatida ishga tushiring"; exit 1; }
log() { printf '\n\033[1;35m==> %s\033[0m\n' "$*"; }

log "1/8 Tizim paketlari va xavfsizlik"
export DEBIAN_FRONTEND=noninteractive
apt-get update -y
apt-get upgrade -y
apt-get install -y curl git ufw fail2ban unattended-upgrades ca-certificates gnupg build-essential python3-pip
# Faqat SSH va veb portlari ochiq; PostgreSQL (5432) va backend (4000) tashqariga CHIQMAYDI
ufw allow OpenSSH
ufw allow 'Nginx Full' 2>/dev/null || { ufw allow 80/tcp; ufw allow 443/tcp; }
ufw --force enable
systemctl enable --now fail2ban
timedatectl set-timezone Asia/Tashkent

# Swap: serverda `npm run build` (tsc + vite) xotirani tig'izlaydi; 8 GB RAM'li VPS'da OOM bo'lmasligi uchun
if ! swapon --show | grep -q /swapfile; then
  if [ ! -f /swapfile ]; then
    fallocate -l 4G /swapfile || dd if=/dev/zero of=/swapfile bs=1M count=4096
    chmod 600 /swapfile
    mkswap /swapfile
  fi
  swapon /swapfile
  grep -q '^/swapfile ' /etc/fstab || echo '/swapfile none swap sw 0 0' >> /etc/fstab
fi
sysctl -w vm.swappiness=10 >/dev/null
echo 'vm.swappiness=10' > /etc/sysctl.d/99-tizimlab-swap.conf

log "2/8 Node.js ${NODE_MAJOR} + pm2"
if ! node -v 2>/dev/null | grep -q "^v${NODE_MAJOR}\."; then
  curl -fsSL "https://deb.nodesource.com/setup_${NODE_MAJOR}.x" | bash -
  apt-get install -y nodejs
fi
npm install -g pm2

log "3/8 PostgreSQL ${PG_VERSION} + pgvector (D-190: 028_rag uchun majburiy)"
apt-get install -y "postgresql-${PG_VERSION}" "postgresql-${PG_VERSION}-pgvector"
systemctl enable --now postgresql

log "4/8 Ilova foydalanuvchisi va baza"
id "$APP_USER" >/dev/null 2>&1 || adduser --disabled-password --gecos "" "$APP_USER"
DB_PASS_FILE="/root/.tizimlab-db-password"
if ! sudo -u postgres psql -tAc "SELECT 1 FROM pg_roles WHERE rolname='${DB_USER}'" | grep -q 1; then
  DB_PASS="$(openssl rand -hex 24)"
  sudo -u postgres psql -v ON_ERROR_STOP=1 -c "CREATE ROLE ${DB_USER} LOGIN PASSWORD '${DB_PASS}';"
  umask 077; echo "$DB_PASS" > "$DB_PASS_FILE"
  echo "Baza paroli: ${DB_PASS_FILE} (faqat root o'qiydi)"
fi
if ! sudo -u postgres psql -tAc "SELECT 1 FROM pg_database WHERE datname='${DB_NAME}'" | grep -q 1; then
  sudo -u postgres createdb -O "$DB_USER" "$DB_NAME"
fi
# Kengaytmani superuser yaratadi — ilova foydalanuvchisiga CREATE EXTENSION huquqi kerak emas
sudo -u postgres psql -d "$DB_NAME" -v ON_ERROR_STOP=1 -c "CREATE EXTENSION IF NOT EXISTS vector WITH SCHEMA public;"

log "5/8 Kod"
if [ ! -d "$APP_DIR/.git" ]; then
  sudo -u "$APP_USER" git clone "$REPO_URL" "$APP_DIR"
fi

log "6/8 nginx (frontend statik + /api va /socket.io → backend :4000)"
apt-get install -y nginx certbot python3-certbot-nginx
cat > "/etc/nginx/sites-available/tizimlab" <<NGINX
server {
    listen 80;
    server_name ${DOMAIN};

    root ${APP_DIR}/frontend/dist;
    index index.html;
    # AI fayl limiti (AI_MAX_FILE_MB ≤ 30) va hujjat yuklash uchun
    client_max_body_size 35m;

    location /api/ {
        proxy_pass http://127.0.0.1:4000;
        proxy_http_version 1.1;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_read_timeout 180s;  # AI ekstraksiya/kopilot javoblari uzoq bo'lishi mumkin
    }

    location /socket.io/ {
        proxy_pass http://127.0.0.1:4000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host \$host;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_read_timeout 3600s;
    }

    # Vite assetlari xeshlangan — uzoq kesh; index.html esa har doim yangi
    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
        try_files \$uri =404;
    }

    location / {
        add_header Cache-Control "no-cache";
        try_files \$uri /index.html;
    }
}
NGINX
ln -sf /etc/nginx/sites-available/tizimlab /etc/nginx/sites-enabled/tizimlab
rm -f /etc/nginx/sites-enabled/default
# Frontend build hali yo'q bo'lsa nginx 404 bermasligi uchun vaqtinchalik papka
sudo -u "$APP_USER" mkdir -p "$APP_DIR/frontend/dist"
chmod o+x "/home/${APP_USER}"
nginx -t
systemctl reload nginx

log "7/8 Let's Encrypt sertifikati"
# DNS A yozuvi shu serverga ishora qilmasa certbot xato beradi — keyin qayta yurgizing
if getent hosts "$DOMAIN" | grep -q "$(curl -fsS https://api.ipify.org)"; then
  certbot --nginx -d "$DOMAIN" -m "$EMAIL" --agree-tos --non-interactive --redirect
else
  echo "DIQQAT: ${DOMAIN} DNS hali bu serverga qaramayapti. DNS'ni yangilagach:"
  echo "  certbot --nginx -d ${DOMAIN} -m ${EMAIL} --agree-tos --non-interactive --redirect"
fi

log "8/8 pm2 avtomatik ishga tushishi"
env PATH="$PATH" pm2 startup systemd -u "$APP_USER" --hp "/home/${APP_USER}" >/dev/null

cat <<DONE

Tayyor. Keyingi qadamlar (docs/ops/SERVER_SETUP.md, 3-bo'lim):
  1) sudo -iu ${APP_USER}; cd ${APP_DIR}; cp backend/.env.example backend/.env; nano backend/.env
     DATABASE_URL=postgres://${DB_USER}:<parol ${DB_PASS_FILE} da>@127.0.0.1:5432/${DB_NAME}
  2) npm ci && npm run build && npm run migrate -w backend
  3) npm run create-super-admin -w backend   (yoki zaxiradan tiklash)
  4) pm2 start npm --name tizimlab-api -- start && pm2 save
  5) bash scripts/server/backup-setup.sh  (kunlik pg_dump → R2)
DONE
