# CloudSolutions SPA

Proyecto base para una solución cloud con frontend estático, API en Node.js y PostgreSQL.

## Arquitectura local
- frontend: Nginx + HTML/CSS/JS
- backend: Node.js + Express
- base de datos: PostgreSQL en Docker

## Estructura
- backend/
- frontend/
- docs/
- scripts/
- terraform/

## Requisitos
- Docker
- Docker Compose
- Node.js 18+ para desarrollo local

## Configuración sensible
1. Copiar [.env.example](.env.example) a .env
2. No subir .env a GitHub
3. En AWS, cambiar DB_HOST por el endpoint de RDS

## Arranque rápido
1. Ejecutar docker compose up --build
2. Abrir frontend en http://localhost
3. Verificar API en http://localhost:3000/api/health

## Endpoints
- GET /api/health
- GET /api/db-health
- GET /api/tareas
- POST /api/tareas
- PUT /api/tareas/:id
- DELETE /api/tareas/:id

## Documentación
- [docs/documentacion_unica.md](docs/documentacion_unica.md)

## Scripts
- [scripts/deploy.sh](scripts/deploy.sh)
- [scripts/deploy_aws.sh](scripts/deploy_aws.sh)
- [scripts/backup.sh](scripts/backup.sh)
- [scripts/restore.sh](scripts/restore.sh)

## Despliegue AWS
- [INSTRUCCIONES_DESPLIEGUE.md](INSTRUCCIONES_DESPLIEGUE.md)
- [CHECKLIST_ENTREGA.md](CHECKLIST_ENTREGA.md)
