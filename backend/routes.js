const router = require('express').Router()
const tasksController = require('./controller')

router.get('/tasks', tasksController.getAllTasks)
router.post('/tasks', tasksController.addTask)
router.put('/tasks/:id', tasksController.updateTask)
router.delete('/tasks/:id', tasksController.deleteTask)
router.patch('/tasks/:id/toggle', tasksController.toggleTask)

module.exports = router