let tasks = [];
let nextId = 0

const getAllTasks = () => {
    return tasks;
}

const addTask = (task) => {
    task.id = nextId++;
    tasks.push(task);
}

const updateTask = (id, updatedTask) => {
    const taskIndex = tasks.findIndex(task => task.id ===id)

    if(taskIndex !== -1) {
        tasks[taskIndex] = updatedTask;
    } else {
        throw new Error('Task not found')
    }
}

const deleteTask = (id) => {
    const taskIndex = tasks.findIndex(task => task.id === id)
    if (taskIndex !== -1) {
        tasks.splice(taskIndex, 1)
    } else {
        throw new Error('Task not found')
    }
}

const toggleTask = (id) => {
    const taskIndex = tasks.findIndex(task => task.id === id)
    if (taskIndex !== -1) {
        tasks[taskIndex].completed = !tasks[taskIndex].completed
    } else {
        throw new Error('Task not found')
    }
}



module.exports = {
    getAllTasks,
    addTask,
    updateTask,
    deleteTask,
    toggleTask
}