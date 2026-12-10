#!/usr/bin/env bash
# backup.sh uchun aws CLI o'rnatadi va har kuni 03:00 (Toshkent) da cron qo'yadi. Ilova foydalanuvchisi sifatida yurgiziladi.
set -euo pipefail
APP_DIR="${APP_DIR:-$HOME/tizimlab}"
if ! command -v aws >/dev/null; then
  python3 -m pip install --user --break-system-packages awscli >/dev/null
  export PATH="$HOME/.local/bin:$PATH"
fi
CRON="0 3 * * * PATH=\$HOME/.local/bin:/usr/bin:/bin bash $APP_DIR/scripts/server/backup.sh >> \$HOME/backup.log 2>&1"
# Bo'sh crontab'da `crontab -l`/`grep -v` 1 qaytaradi — pipefail skriptni to'xtatmasligi uchun || true
( crontab -l 2>/dev/null | grep -v 'scripts/server/backup.sh' || true; echo "$CRON" ) | crontab -
bash "$APP_DIR/scripts/server/backup.sh"
echo "Kunlik zaxira sozlandi (03:00). Tiklash: docs/ops/SERVER_SETUP.md, 5-bo'lim."
