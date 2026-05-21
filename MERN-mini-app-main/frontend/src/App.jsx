import { useEffect, useState } from 'react'
import axios from 'axios'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'

export default function App() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Fetch all tasks from the backend
  const fetchTasks = async () => {
    try {
      setLoading(true)
      setError(null)
      const { data } = await axios.get('/api/tasks')
      setTasks(data)
    } catch (err) {
      setError('Failed to load tasks. Is the backend running?')
    } finally {
      setLoading(false)
    }
  }

  // Add a new task
  const addTask = async (title) => {
    const { data } = await axios.post('/api/tasks', { title })
    setTasks((prev) => [data, ...prev])
  }

  // Delete a task
  const deleteTask = async (id) => {
    await axios.delete(`/api/tasks/${id}`)
    setTasks((prev) => prev.filter((t) => t._id !== id))
  }

  useEffect(() => {
    fetchTasks()
  }, [])

  return (
    <div className="app-container">
      <h1 className="title">🗒️ Task Manager</h1>

      <TaskForm onAdd={addTask} />

      {loading && <p className="status">Loading tasks</p>}
      {error && <p className="status error">{error}</p>}

      {!loading && !error && (
        <TaskList tasks={tasks} onDelete={deleteTask} />
      )}
    </div>
  )
}
