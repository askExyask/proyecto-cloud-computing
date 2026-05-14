# CloudSolutions SPA - Documentación General

## 1. Resumen del proyecto
CloudSolutions SPA es una aplicación web de gestión de tareas basada en una arquitectura cloud con:
- Frontend estático con Nginx
- Backend Node.js + Express
- Base de datos PostgreSQL
- Contenedores con Docker
- Despliegue en AWS con EC2 + RDS
````markdown
## 2. Objetivo
Implementar una solución funcional en AWS que cumpla con:
- servidor de aplicación accesible por navegador
- base de datos persistente
- uso de contenedores
- seguridad básica
- plan de recuperación ante desastres
- plan de continuidad operacional

 # CloudSolutions SPA - Documentación General

## 1. Resumen del proyecto
CloudSolutions SPA es una aplicación web de gestión de tareas basada en una arquitectura cloud con:
- Frontend estático con Nginx
- Backend Node.js + Express
- Base de datos PostgreSQL
- Contenedores con Docker
- Despliegue en AWS con EC2 + RDS

## 2. Objetivo
Implementar una solución funcional en AWS que cumpla con:
- servidor de aplicación accesible por navegador
- base de datos persistente
- uso de contenedores
- seguridad básica
- plan de recuperación ante desastres
- plan de continuidad operacional

## 3. Arquitectura
### Componentes actuales
- Frontend: Nginx sirviendo HTML, CSS y JavaScript
- Backend: Node.js con Express
- Base de datos: PostgreSQL
- Orquestación: Docker Compose

### Flujo de funcionamiento
1. El usuario abre el frontend.
2. El frontend hace peticiones al backend por la ruta /api.
3. El backend procesa las solicitudes REST.
4. El backend guarda y consulta datos en PostgreSQL.

### Endpoints
- GET /api/health
- GET /api/db-health
- GET /api/tareas
- POST /api/tareas
- PUT /api/tareas/:id
- DELETE /api/tareas/:id

## 4. Seguridad básica
- Variables sensibles fuera del código.
- Archivo .env no se sube a GitHub.
- Security Group de EC2 con SSH restringido a la IP del grupo.
- Puerto 80 abierto para el frontend.
- Puerto 5432 en RDS permitido solo desde el Security Group de EC2.
- Base de datos sin acceso público directo.

## 5. DRP - Disaster Recovery Plan
### Escenarios
#### Caída del backend
- Reiniciar contenedores.
- Revisar logs.
- Validar /api/health.

#### Problema con la base de datos
- Restaurar backup SQL.
- Reejecutar init.sql si es necesario.

#### Caída del entorno completo
- Rehacer el despliegue con Docker Compose.
- Volver a crear la EC2 o reposicionar el servicio.

### Objetivos
- RTO: 10 a 20 minutos
- RPO: último backup disponible

## 6. BCP - Business Continuity Plan
### Procesos críticos
- Crear tareas
- Consultar tareas
- Mantener persistencia de datos

### Riesgos
- caída de EC2
- corrupción de datos
- mala configuración de red
- error humano al desplegar

### Mitigaciones
- RDS con backups automáticos
- contenedores reproducibles
- documentación de despliegue
- separación de secretos

## 7. Despliegue en AWS
### Requisitos previos
- EC2 creada
- RDS creada
- Git instalado en la EC2
- Docker y Docker Compose instalados en la EC2

### Security Groups
#### EC2
- SSH 22 solo desde tu IP
- HTTP 80 abierto para pruebas

#### RDS
- PostgreSQL 5432 solo desde el Security Group de EC2

### Archivo .env en EC2
Crear un archivo .env en la raíz del proyecto con:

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

### Paso a paso
1. Crear el repositorio en GitHub.
2. Subir el proyecto sin el archivo .env.
3. Crear la EC2.
4. Crear la RDS.
5. Configurar los Security Groups.
6. Conectarse por SSH a la EC2.
7. Instalar Git, Docker y Docker Compose.
8. Clonar el repositorio.
9. Crear el archivo .env con el endpoint real de RDS.
10. Ejecutar:

```bash
bash scripts/deploy_aws.sh
```

11. Abrir la IP pública de la EC2 en el navegador.
12. Probar crear una tarea y verificar persistencia en RDS.

## 8. Costos aproximados
Los costos dependen del uso del laboratorio AWS Academy, pero una estimación académica puede incluir:
- EC2 de pruebas
- RDS de prueba
- almacenamiento EBS
- transferencia de datos

## 9. Conclusiones
La solución cumple con la base requerida para la evaluación porque:
- usa Docker
- tiene una aplicación funcional
- persiste datos en base de datos
- separa secretos del repositorio
- documenta seguridad, DRP, BCP y despliegue

## 10. Archivos principales
- backend/
- frontend/
- docker-compose.yml
- docker-compose.aws.yml
- .env.example
- scripts/deploy_aws.sh
- docs/diagrama_infraestructura.png
