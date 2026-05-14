const express = require('express');
const cors = require('cors');
require('dotenv').config();

const routes = require('./routes');
const { pool } = require('./config/database');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use('/api', routes);

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'backend' });
});

app.get('/api/db-health', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW() AS now');
    res.json({ status: 'ok', database: result.rows[0].now });
  } catch (error) {
    res.status(500).json({ status: 'error', error: error.message });
  }
});

// Verificación de conexión a la BD al iniciar (ayuda a diagnosticar problemas de conexión)
(async function checkDatabaseOnStart() {
  try {
    const client = await pool.connect();
    console.log('Conexión a la base de datos establecida correctamente.');
    client.release();
  } catch (err) {
    console.error('Error al conectar a la base de datos al iniciar:', err.message);
  }
})();

app.listen(PORT, () => {
  console.log(`Backend escuchando en el puerto ${PORT}`);
});
