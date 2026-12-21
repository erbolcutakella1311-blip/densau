#!/bin/sh
# Ежедневная резервная копия базы и фото. Добавьте в cron: 0 3 * * * /opt/densau/pilot/deploy/backup.sh
# Копии хранятся на этом же сервере в Казахстане; копию в другой ЦОД держите тоже только в РК.
set -e
cd "$(dirname "$0")"
D=/var/backups/densau; mkdir -p $D
T=$(date +%F)
docker compose exec -T db pg_dump -U densau -Fc densau > $D/db-$T.dump
docker compose cp app:/data/uploads - > $D/uploads-$T.tar
find $D -type f -mtime +30 -delete
