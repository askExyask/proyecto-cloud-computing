const { pool } = require('../config/database');

async function listTasks(req, res) {
  try {
    const result = await pool.query('SELECT * FROM tareas ORDER BY id DESC');
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

async function createTask(req, res) {
  const { titulo, descripcion } = req.body;

  if (!titulo) {
    return res.status(400).json({ error: 'El campo titulo es obligatorio' });
  }

  try {
    const result = await pool.query(
      'INSERT INTO tareas (titulo, descripcion, estado) VALUES ($1, $2, $3) RETURNING *',
      [titulo, descripcion || '', 'pendiente']
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

async function updateTask(req, res) {
  const { id } = req.params;
  const { titulo, descripcion, estado } = req.body;

  try {
    const result = await pool.query(
      `UPDATE tareas
       SET titulo = COALESCE($1, titulo),
           descripcion = COALESCE($2, descripcion),
           estado = COALESCE($3, estado),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $4
       RETURNING *`,
      [titulo ?? null, descripcion ?? null, estado ?? null, id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Tarea no encontrada' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

async function deleteTask(req, res) {
  const { id } = req.params;

  try {
    const result = await pool.query('DELETE FROM tareas WHERE id = $1 RETURNING id', [id]);

    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Tarea no encontrada' });
    }

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

module.exports = { listTasks, createTask, updateTask, deleteTask };