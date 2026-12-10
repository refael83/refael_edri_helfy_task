import { useState, useEffect } from 'react'
import Slider from 'react-slick'

export function TasksList() {
    const [tasks, setTasks] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    

    useEffect(() => {
        const fetchTasks = async () => {
            console.log('asdfasdf');
            
            try {
                const response = await fetch('http://localhost:4000/api/tasks')
                const data = await response.json()  
                setTasks(data)
            } catch (error) {
                setError(error.message)
            } finally {
                setLoading(false)
            }
            }

        fetchTasks();
    }, [])

    if(loading) {
        return <div> loading </div>
    }

    if(error) {
        return <div> Error: {error} </div>
    }


const settings = {
    dots: true, 
    infinite: true, 
    speed: 500,
    slidesToShow: 1, 
    slidesToScroll: 1 
  };

  const onDeleteTask = async (taskId) => {
    try {
        const response = await fetch(`http://localhost:4000/api/tasks/${taskId}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error('Failed to delete task');
        }

        setTasks(tasks.filter(task => task.id !== taskId));
    } catch (error) {
        setError(error.message);
    }
};

const onToggleTask = async (taskId) => {
    try {
        const response = await fetch(`http://localhost:4000/api/tasks/${taskId}/toggle`, {
            method: 'PATCH'
        });

        if (!response.ok) {
            throw new Error('Failed to toggle task');
        }
        
        setTasks(tasks.map(task => 
            task.id === taskId ? { ...task, completed: !task.completed } : task
        ));
    } catch (error) {
        setError(error.message);
    }
}



return (
    <div>
        <h1>Tasks List</h1>
        {tasks.length === 0 ? (
            <p> No tasks available.</p>
        ): (
            <Slider {...settings}>
                {tasks.map((task) => (
                    <div key={task.id}>
                        <h3>{task.title}</h3>
                        <p>{task.description}</p>
                        <p>Status: {task.completed ? 'Completed' : 'Pending' }</p>
                        <p> Created: {task.createdAt}</p>
                        <p> Priority: {task.priority }</p>
                        <button onClick={() => onDeleteTask(task.id)}>Delete</button>
                        <button onClick={() => onToggleTask(task.id)}>Toggle</button>
                    </div>

                ))}
            </Slider>
        )}
    </div>
)
}