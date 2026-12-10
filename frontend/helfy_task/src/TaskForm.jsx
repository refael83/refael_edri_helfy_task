import { useState } from 'react';

export function TaskForm() {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('low');
    const [completed, setCompleted] = useState(false);
    const [createdAt, setCreatedAt] = useState(new Date().toISOString());
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const task = {
            title,
            description,
            priority,
            completed,
            createdAt
        };

        setLoading(true);
         try {
            const response = await fetch('http://localhost:4000/api/tasks', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(task)
            });

            if (!response.ok) {
                throw new Error('Failed to add task');
            }  

            const newTask = await response.json()

            setTitle('');
            setDescription('');
            setPriority('low');
            setCompleted(false);
            setCreatedAt(new Date().toISOString());
         } catch (error) {
            setError(error.message);
         } finally {
            setLoading(false);
         }
    }

    return (
        <div>
            <h2>Add New Task</h2>
        <form onSubmit={handleSubmit}>
            <div>
                <label>Title:</label>
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />
            </div>
            <div>
                <label>Description:</label>
                <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
            </div>
            <div>
                <label>Priority:</label>
                <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                </select>
            </div>
            <div>
                <label>Completed:</label>
                <input
                    type="checkbox"
                    checked={completed}
                    onChange={(e) => setCompleted(e.target.checked)}
                />
            </div>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <button type="submit" disabled={loading}>
                {loading ? 'Adding...' : 'Add Task'}
            </button>
        </form>
        </div>
    );
}