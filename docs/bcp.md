# BCP

## Alcance
Mantener operativa la solución durante incidencias técnicas sin depender de EC2 por ahora.

## Procesos críticos
- Consulta de tareas.
- Creación de tareas.
- Persistencia en PostgreSQL.

## Dependencias
- Docker Engine.
- Docker Compose.
- Backend Express.
- PostgreSQL.

## Contingencias
- Reinicio de contenedores.
- Restauración de backup.
- Recreación del entorno con init.sql.

## Roles
- Desarrollo: corrección de código.
- Operación: revisión de contenedores y datos.
- Documentación: actualización de DRP/BCP.
