import { useState, useEffect } from 'react';
import './App.css';

const API = 'http://localhost:3001'; //Puerto del Back

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    getTasks();
  }, []);

  async function getTasks() {
    const res = await fetch(`${API}/tasks`); //Get
    const data = await res.json();
    setTasks(data);
  }

  async function createTask(e) {
    e.preventDefault();
    if (!title.trim()) return;
    const res = await fetch(`${API}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    });
    if (!res.ok) {
      const data = await res.json();
      setError(data.error);
      return;
    }
    const task = await res.json();
    setTasks((prev) => [...prev, task]);
    setTitle('');
    setError('');
  }

  async function changeStatus(task) {
    const newStatus = task.status === 'Completed' ? 'Incomplete' : 'Completed';
    const res = await fetch(`${API}/tasks/${task.id}`, { //Put
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus }),
    });
    if (!res.ok) return;
    setTasks((prev) =>
      prev.map((t) => (t.id === task.id ? { ...t, status: newStatus } : t))
    );
  }

  async function deleteTask(id) {
    const res = await fetch(`${API}/tasks/${id}`, { method: 'DELETE' });
    if (!res.ok) return;
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <div className="container">
      <h1>To-Do App</h1>

      <form onSubmit={createTask} className="form">
        <input
          type="text"
          placeholder="Create a new task..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>
      {error && <p className="error">{error}</p>}

      <ul className="task-list">
        {tasks.length === 0 && <p className="empty">No tasks yet.</p>}
        {tasks.map((task) => (
          <li
            key={task.id}
            className={`task-item ${task.status === 'Completed' ? 'completed' : ''}`}
          >
            <input
              type="checkbox"
              checked={task.status === 'Completed'}
              onChange={() => changeStatus(task)}
            />
            <span className="task-title">{task.title}</span>
            <span
              className={`badge ${
                task.status === 'Completed' ? 'badge-done' : 'badge-pending'
              }`}
            >
              {task.status}
            </span>
            <button className="delete-btn" onClick={() => deleteTask(task.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
