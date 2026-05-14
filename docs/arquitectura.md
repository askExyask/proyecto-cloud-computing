# Arquitectura

## Objetivo
Construir una aplicación base de gestión de tareas lista para evolucionar hacia AWS.

## Componentes actuales
- Frontend estático servido con Nginx.
- Backend Node.js con Express.
- PostgreSQL local en Docker.
- Docker Compose para orquestación.

## Flujo
1. El usuario interactúa con el frontend.
2. El frontend consume la API REST del backend.
3. El backend lee y escribe en PostgreSQL.
4. La base de datos se inicializa con init.sql.

## Endpoints principales
- GET /api/health
- GET /api/db-health
- GET /api/tareas
- POST /api/tareas
- PUT /api/tareas/:id
- DELETE /api/tareas/:id

## Evolución futura en AWS
- Migrar PostgreSQL a RDS.
- Desplegar backend en EC2 o ECS.
- Publicar frontend mediante S3 + CloudFront o Nginx en EC2.
- Añadir Route 53 y HTTPS.
