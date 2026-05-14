# Checklist de entrega

## 1. Repositorio GitHub
- [ ] Código fuente subido
- [ ] backend/Dockerfile presente
- [ ] frontend/Dockerfile presente
- [ ] docker-compose.yml presente
- [ ] docker-compose.aws.yml presente
- [ ] README.md actualizado
- [ ] INSTRUCCIONES_DESPLIEGUE.md actualizado
- [ ] docs/arquitectura.md listo
- [ ] docs/drp.md listo
- [ ] docs/bcp.md listo
- [ ] .gitignore excluye .env

## 2. AWS
- [ ] EC2 creada
- [ ] RDS creada
- [ ] Security Group de EC2 creado
- [ ] Security Group de RDS creado
- [ ] RDS permite 5432 solo desde EC2
- [ ] .env configurado en EC2
- [ ] Contenedores levantados en EC2
- [ ] Frontend accesible por navegador
- [ ] API responde en /api/health
- [ ] API responde en /api/db-health

## 3. Presentación
- [ ] Arquitectura explicada
- [ ] Seguridad explicada
- [ ] DRP explicado
- [ ] BCP explicado
- [ ] Demo funcionando
