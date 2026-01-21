import Column from "./Column";

export default function Board({
  tasks,
  onDrop,
  onDragStart,
  reorderTask,
  deleteTask,
  openTask
}) {
  return (
    <div className="board">
      <Column title="To Do" status="todo" {...{ tasks, onDrop, onDragStart, reorderTask, deleteTask, openTask }} />
      <Column title="Doing" status="doing" {...{ tasks, onDrop, onDragStart, reorderTask, deleteTask, openTask }} />
      <Column title="Done" status="done" {...{ tasks, onDrop, onDragStart, reorderTask, deleteTask, openTask }} />
    </div>
  );
}
