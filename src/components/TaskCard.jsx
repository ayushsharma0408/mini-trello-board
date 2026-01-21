export default function TaskCard({
  task,
  onDragStart,
  reorderTask,
  deleteTask,
  openTask
}) {
  return (
    <div
      className="task"
      draggable
      onDragStart={e => onDragStart(e, task.id)}
      onDragOver={e => e.preventDefault()}
      onDrop={e => {
        const dragId = e.dataTransfer.getData("taskId");
        reorderTask && reorderTask(dragId, task.id);
      }}
    >
      <span onClick={() => openTask(task)}>{task.title}</span>
      <div className="actions">
        <button onClick={() => openTask(task)}>✏️</button>
        <button onClick={() => deleteTask(task.id)}>🗑</button>
      </div>
    </div>
  );
}
