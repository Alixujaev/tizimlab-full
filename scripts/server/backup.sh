#!/usr/bin/env bash
# Kunlik baza zaxirasi: pg_dump -Fc → Cloudflare R2 (S3-mos). Server o'chib qolsa ham zaxira serverdan TASHQARIDA turadi.
# Sozlamalar backend/.env dan olinadi (DATABASE_URL, R2_*). R2 bucket'ida `backups/` uchun lifecycle qoidasi
# (masalan 30 kun) Cloudflare panelida qo'yiladi — skript eski fayllarni o'chirmaydi.
set -euo pipefail
APP_DIR="${APP_DIR:-$HOME/tizimlab}"
set -a; . "$APP_DIR/backend/.env"; set +a

STAMP="$(date +%Y-%m-%d_%H%M)"
FILE="/tmp/tizimlab_${STAMP}.dump"
trap 'rm -f "$FILE"' EXIT

pg_dump -Fc --no-owner "$DATABASE_URL" -f "$FILE"
AWS_ACCESS_KEY_ID="$R2_ACCESS_KEY_ID" AWS_SECRET_ACCESS_KEY="$R2_SECRET_ACCESS_KEY" AWS_DEFAULT_REGION=auto \
  aws s3 cp "$FILE" "s3://${R2_BUCKET}/backups/db/tizimlab_${STAMP}.dump" --endpoint-url "$R2_ENDPOINT" --only-show-errors
echo "Zaxira yuklandi: backups/db/tizimlab_${STAMP}.dump"
