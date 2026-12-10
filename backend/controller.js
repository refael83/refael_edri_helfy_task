const tasksService = require('./service')

const getAllTasks = (req, res) => {
    const tasks = tasksService.getAllTasks()
    res.json(tasks)
}

const addTask = (req, res) => {
    const newTask = req.body
    tasksService.addTask(newTask)
    res.status(201).json(newTask)
}

const updateTask = (req, res) => {
    const taskId = parseInt(req.params.id)
    const updatedTask = req.body

    try {
        tasksService.updateTask(taskId, updatedTask)
        res.status(200).json(updatedTask)
    } catch (error) {
        res.status(404).json({error: error.message})
    }
}

const deleteTask = (req, res) => {
    const taskId = parseInt(req.params.id)
    try {
        tasksService.deleteTask(taskId)
        res.status(200).json({message: 'Task deleted successfully'})
    } catch (error) {
        res.status(404).json({error: error.message})
    }
}

const toggleTask = (req, res) => {
    const taskId = parseInt(req.params.id)
    try {
        tasksService.toggleTask(taskId)
        res.status(200)
    } catch (error) {
        res.status(404).json({error: error.message})
    }
}

module.exports = {
    getAllTasks,
    addTask,
    updateTask,
    deleteTask,
    toggleTask
}