import TaskCard from "./TaskCard";

export default function Column({
  title,
  status,
  tasks,
  onDrop,
  onDragStart,
  reorderTask,
  deleteTask,
  openTask
}) {
  const filtered = tasks.filter(t => t.status === status);

  return (
    <div
      className="column"
      onDragOver={e => e.preventDefault()}
      onDrop={e => onDrop(e, status)}
    >
      <h3>{title} ({filtered.length})</h3>

      {filtered.map(task => (
        <TaskCard
          key={task.id}
          task={task}
          onDragStart={onDragStart}
          reorderTask={reorderTask}
          deleteTask={deleteTask}
          openTask={openTask}
        />
      ))}
    </div>
  );
}
