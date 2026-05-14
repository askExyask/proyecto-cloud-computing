const { Pool } = require('pg');

// Detectar si debemos usar SSL. Algunas instancias RDS requieren conexión encriptada.
const dbHost = process.env.DB_HOST || '';
const envSsl = process.env.DB_SSL === 'true';
const autoSsl = dbHost.includes('rds.amazonaws.com') || dbHost.includes('rds.amazonaws');
const useSsl = envSsl || autoSsl;

const pool = new Pool({
  host: dbHost,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 5432,
  ssl: useSsl ? { rejectUnauthorized: false } : false,
});

module.exports = { pool };
