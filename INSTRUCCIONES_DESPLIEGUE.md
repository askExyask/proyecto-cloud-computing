# Instrucciones de despliegue local y AWS

## 1. Preparar variables
1. Copiar [.env.example](.env.example) a .env.
2. Completar credenciales de PostgreSQL o endpoint de RDS.
3. No subir el archivo .env a GitHub.

## 2. Levantar servicios localmente
```bash
docker compose up --build
```

## 3. Accesos
- Frontend: http://localhost
- API: http://localhost:3000/api/health
- BD: localhost:5432

## 4. Validación funcional
1. Abrir el frontend.
2. Crear una tarea.
3. Confirmar que aparece en la lista.
4. Probar la API con /api/db-health.

## 5. Despliegue en EC2 con RDS
1. Instalar Docker, Docker Compose y Git en la instancia EC2.
2. Clonar el repositorio.
3. Crear el archivo .env con los datos de RDS.
4. Verificar que el Security Group de RDS permita 5432 solo desde el SG de EC2.
5. Dar permisos de ejecución a scripts/deploy_aws.sh si aplica.
6. Ejecutar bash scripts/deploy_aws.sh.
7. Acceder por el navegador usando la IP pública de EC2.

## 6. Contenido sugerido del archivo .env
```bash
POSTGRES_USER=cloudsolutions
POSTGRES_PASSWORD=ChangeMe123!
POSTGRES_DB=projectsdb
DB_HOST=<endpoint-rds>
DB_PORT=5432
DB_USER=cloudsolutions
DB_PASSWORD=ChangeMe123!
DB_NAME=projectsdb
DB_SSL=false
```

## 7. Archivos importantes
- backend/.env.example
- init.sql
- docker-compose.yml
- backend/controllers/tasksController.js
- docs/documentacion_unica.md
- CHECKLIST_ENTREGA.md

## 8. Siguientes pasos sugeridos
1. Mantener PostgreSQL en RDS.
2. Publicar frontend y backend detrás de un dominio.
3. Añadir HTTPS con certificado.
4. Completar DRP y BCP para la presentación.
