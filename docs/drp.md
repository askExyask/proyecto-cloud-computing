# DRP

## Alcance
Plan de recuperación ante fallos del entorno local y futura migración a AWS.

## Escenarios
### 1. Caída del backend
- Reiniciar el contenedor del backend.
- Revisar logs de Docker.
- Validar /api/health.

### 2. Corrupción de la base de datos
- Restaurar desde backup SQL.
- Levantar nuevamente el servicio db.

### 3. Pérdida completa del entorno
- Rehacer con docker compose up --build.
- Aplicar init.sql para reponer tablas.

## Objetivos
- RTO: 10 a 20 minutos en entorno local.
- RPO: último backup ejecutado.

## Evidencias requeridas
- Backup generado.
- Restauración verificada.
- Endpoint de salud operativo.
