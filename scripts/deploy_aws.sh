#!/usr/bin/env bash
set -euo pipefail

if [ ! -f .env ]; then
  echo "Falta el archivo .env en la raíz del proyecto"
  exit 1
fi

echo "Iniciando despliegue para EC2 + RDS"
docker compose -f docker-compose.aws.yml up --build -d
echo "Despliegue AWS listo"