#!/usr/bin/env bash
set -euo pipefail

BACKUP_FILE="backup_$(date +%Y%m%d_%H%M%S).sql"

echo "Generando backup en ${BACKUP_FILE}"
docker compose exec -T db pg_dump -U cloudsolutions projectsdb > "${BACKUP_FILE}"
echo "Backup completado"
