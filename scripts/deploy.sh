#!/usr/bin/env bash
set -euo pipefail

echo "Iniciando despliegue local con Docker Compose"
docker compose up --build -d
echo "Despliegue listo"
