# Paso a paso AWS Academy

## A. Preparar GitHub
1. Crear el repositorio en GitHub.
2. Subir el proyecto sin el archivo .env.
3. Confirmar que .gitignore excluye secretos.

## B. Crear la red de seguridad
### Security Group de EC2
- Inbound SSH 22 desde tu IP
- Inbound HTTP 80 desde 0.0.0.0/0
- Inbound HTTPS 443 desde 0.0.0.0/0

### Security Group de RDS
- Inbound PostgreSQL 5432 solo desde el Security Group de EC2

## C. Crear RDS
1. Elegir PostgreSQL.
2. Definir usuario, contraseña y nombre de base.
3. Activar acceso solo desde la EC2.
4. Copiar el endpoint de RDS.

## D. Preparar EC2
1. Conectarte por SSH.
2. Instalar Git, Docker y Docker Compose.
3. Clonar el repositorio desde GitHub.
4. Crear el archivo .env en la raíz.

## E. Contenido del .env
```dotenv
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

## F. Levantar la aplicación
```bash
bash scripts/deploy_aws.sh
```

## G. Validar
- Abrir la IP pública de la EC2
- Verificar que cargue el frontend
- Crear una tarea
- Revisar que se guarde en RDS
