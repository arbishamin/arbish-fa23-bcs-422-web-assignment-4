export default function TaskItem({ task, onDelete }) {
  const formattedDate = new Date(task.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  })

  return (
    <li className="task-item" id={`task-${task._id}`}>
      <span>{task.title}</span>
      <span className="date">{formattedDate}</span>
      <button
        className="delete-btn"
        onClick={() => onDelete(task._id)}
        aria-label={`Delete ${task.title}`}
        title="Delete task"
      >
        ✕
      </button>
    </li>
  )
}
