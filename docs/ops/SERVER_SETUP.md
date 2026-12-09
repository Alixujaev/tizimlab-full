# Production serverni noldan qurish

Eski Contabo VPS 2026-11 oxirida to'lanmagani sababli o'chirilgan (IP boshqa mijozga berilgan). Bu qo'llanma —
yangi serverni Docker'siz (D-11) qayta qurish va shunga o'xshash holatda tiklash tartibi. Deploy keyin avvalgidek
`.github/workflows/deploy.yml` orqali (CI `main` da yashil → SSH → `git pull`, build, migrate, `pm2 restart`).

## 0. Server olishdan oldin

- [ ] Domen panelida `lab.tizimlab.uz` A yozuvi eski IP (178.18.248.89) dan olib tashlangan — u endi begona server.
- [ ] Telegram bot menyu tugmasi vaqtincha standart holatga qaytarilgan (eski domen begona serverni ochadi).
- [ ] Eski serverda turgan sirlar almashtirilgan: Telegram bot token (BotFather `/revoke`), R2 access key,
      AI/Embedding kalitlari, deploy SSH kaliti. JWT sirlari yangi serverda yangidan yaratiladi.
- [ ] Zaxira qidirilgan: Contabo support (snapshot/Auto Backup), R2 `backups/` papkasi. Fayllar R2'da — joyida.

## 1. VPS

- Ubuntu 24.04, kamida 4 vCPU / 8 GB RAM, region Yevropa (Germaniya).
- **Avtomatik to'lov yoqilgan**, to'lov xabarlari muntazam o'qiladigan email'ga boradi.
- Auto Backup qo'shimchasi yoqilgan (kunlik `pg_dump` → R2 bunga qo'shimcha, server tashqarisida).
- SSH: parol bilan emas, kalit bilan kirish; root parolini panelda saqlang (konsol uchun).

## 2. O'rnatish skripti

Serverga root sifatida kiring va:

```bash
curl -fsSL https://raw.githubusercontent.com/Alixujaev/tizimlab-full/main/scripts/server/server-setup.sh -o setup.sh
less setup.sh                      # o'qib chiqing
DOMAIN=lab.tizimlab.uz EMAIL=<sizning email> bash setup.sh
```

Skript: tizim yangilanishi, ufw (faqat 22/80/443), fail2ban, Node 24, pm2, PostgreSQL 16 + pgvector,
`tizimlab` foydalanuvchisi va bazasi (parol `/root/.tizimlab-db-password` da), repo clone, nginx
(frontend statik + `/api`, `/socket.io` → `127.0.0.1:4000`), Let's Encrypt (DNS tayyor bo'lsa), pm2 autostart.
Repo private bo'lsa clone uchun deploy kalit yoki token kerak (`REPO_URL=` bilan berish mumkin).

DNS hali yangilanmagan bo'lsa: A yozuvini yangi IP'ga qo'ying, tarqalgach skript oxirida ko'rsatilgan `certbot` buyrug'ini yurgizing.

## 3. Ilova

```bash
sudo -iu tizimlab
cd ~/tizimlab
cp backend/.env.example backend/.env && chmod 600 backend/.env && nano backend/.env
```

| O'zgaruvchi | Qiymat |
|---|---|
| `NODE_ENV` | `production` |
| `DATABASE_URL` | `postgres://tizimlab:<parol>@127.0.0.1:5432/tizimlab` |
| `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET` | har biri yangi: `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"` |
| `FRONTEND_URL` | `https://lab.tizimlab.uz` |
| `R2_*` | Cloudflare panelidan (yangi access key) |
| `TELEGRAM_BOT_TOKEN`, `TELEGRAM_BOT_USERNAME` | yangi (revoke qilingan) token |
| `TELEGRAM_WEBHOOK_URL` | `https://lab.tizimlab.uz/api/v1/telegram/webhook` |
| `TELEGRAM_WEBHOOK_SECRET` | yangi tasodifiy qator (faqat `A-Za-z0-9_-`) |
| AI/RAG | `docs/ops/DEPLOY_CHECKLIST.md` 2-bo'lim |

```bash
npm ci
npm run build
npm run migrate -w backend
npm run create-super-admin -w backend      # faqat zaxira tiklanmasa (5-bo'lim)
pm2 start npm --name tizimlab-api -- start
pm2 save
curl -fsS https://lab.tizimlab.uz/api/v1/health   # {"status":"ok"}
```

Mavjud hujjatlar bo'lsa RAG indeksini qayta qurish: `npm run rag:reindex:dist -w backend`.

## 4. Telegram

Kod webhook'ni o'zi o'rnatmaydi — bir marta qo'lda (token va secret `.env` dagi bilan bir xil):

```bash
set -a; . backend/.env; set +a
curl -fsS "https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/setWebhook" \
  -d "url=${TELEGRAM_WEBHOOK_URL}" -d "secret_token=${TELEGRAM_WEBHOOK_SECRET}"
curl -fsS "https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/getWebhookInfo"
```

Menyu tugmasi (WebApp) backend ishga tushganda `TELEGRAM_WEBAPP_URL` bilan avtomatik o'rnatiladi.

**Lokal ishlab chiqishda production bot tokenini ishlatmang.** Development'da bot polling rejimida ishlaydi va
grammy webhook'ni o'chiradi — production bot xabar olmay qoladi. Lokal uchun BotFather'da alohida test bot oching.

## 5. Zaxira va tiklash

```bash
bash scripts/server/backup-setup.sh    # aws CLI + kunlik 03:00 cron + darhol bitta zaxira
```

Zaxiralar: R2 `backups/db/tizimlab_<sana>.dump`. Eski fayllarni o'chirish uchun bucket'da lifecycle qoidasi qo'ying.

Tiklash (bo'sh bazaga, migratsiyadan OLDIN):

```bash
aws s3 cp s3://$R2_BUCKET/backups/db/<fayl>.dump /tmp/restore.dump --endpoint-url $R2_ENDPOINT
pg_restore --no-owner --role=tizimlab -d "$DATABASE_URL" /tmp/restore.dump
npm run migrate -w backend             # dump'dan keyingi migratsiyalar
```

## 6. Avtomatik deploy'ni qayta yoqish

1. Deploy uchun yangi SSH kalit: `ssh-keygen -t ed25519 -f deploy_key -N ""`; `deploy_key.pub` → serverda
   `/home/tizimlab/.ssh/authorized_keys`.
2. Server fingerprint'ini konsoldan oling (`ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub`) va
   `ssh-keyscan -t ed25519 <IP>` natijasi bilan solishtiring.
3. GitHub → Settings → Secrets → Actions: `DEPLOY_HOST` (IP yoki domen), `DEPLOY_USER=tizimlab`,
   `DEPLOY_SSH_KEY` (`deploy_key` mazmuni), `DEPLOY_KNOWN_HOSTS` (`ssh-keyscan` natijasi).
4. Actions → Deploy → **Enable workflow** → **Run workflow** (main). Health check yashil bo'lishi kerak.
