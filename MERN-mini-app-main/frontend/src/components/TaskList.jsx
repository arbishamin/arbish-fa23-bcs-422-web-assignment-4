import TaskItem from './TaskItem'

export default function TaskList({ tasks, onDelete }) {
  if (!tasks.length) {
    return <p className="empty">No tasks yet — add one above!</p>
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem key={task._id} task={task} onDelete={onDelete} />
      ))}
    </ul>
  )
}
