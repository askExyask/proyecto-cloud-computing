#!/usr/bin/env bash
set -euo pipefail

if [ $# -ne 1 ]; then
	echo "Uso: bash scripts/restore.sh <archivo.sql>"
	exit 1
fi

BACKUP_FILE="$1"

echo "Restaurando desde ${BACKUP_FILE}"
cat "${BACKUP_FILE}" | docker compose exec -T db psql -U cloudsolutions -d projectsdb
echo "Restauración completada"
