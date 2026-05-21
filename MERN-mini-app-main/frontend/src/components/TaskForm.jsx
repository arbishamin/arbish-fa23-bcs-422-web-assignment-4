import { useState } from 'react'

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [msg, setMsg] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!title.trim()) return

    setSubmitting(true)
    setMsg(null)
    try {
      await onAdd(title.trim())
      setTitle('')
      setMsg('✓ Task added!')
    } catch {
      setMsg('✗ Failed to add task')
    } finally {
      setSubmitting(false)
      setTimeout(() => setMsg(null), 2500)
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        id="task-input"
        type="text"
        placeholder="What needs to be done?"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        disabled={submitting}
        required
      />
      <button id="add-task-btn" type="submit" disabled={submitting}>
        {submitting ? 'Adding…' : '+ Add'}
      </button>
      {msg && <small className="feedback">{msg}</small>}
    </form>
  )
}
