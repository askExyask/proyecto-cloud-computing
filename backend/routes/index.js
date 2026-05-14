const express = require('express');
const { health } = require('../controllers/healthController');
const {
	listTasks,
	createTask,
	updateTask,
	deleteTask,
} = require('../controllers/tasksController');

const router = express.Router();

router.get('/health', health);
router.get('/tareas', listTasks);
router.post('/tareas', createTask);
router.put('/tareas/:id', updateTask);
router.delete('/tareas/:id', deleteTask);

module.exports = router;
