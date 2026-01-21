import { useState } from "react";
import TaskCard from "./TaskCard";

export default function SearchBar({
  search,
  setSearch,
  tasks,
  addTask,
  onDragStart,
  deleteTask,
  openTask
}) {
  const [newTask, setNewTask] = useState("");

  const handleAdd = () => {
    if (!newTask.trim()) return;
    addTask(newTask.trim());
    setNewTask("");
  };

  return (
    <div className="search-box">
      <input
        placeholder="Search tasks..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <div className="add-row">
        <input
          placeholder="New task"
          value={newTask}
          onChange={e => setNewTask(e.target.value)}
        />
        <button onClick={handleAdd}>Add</button>
      </div>

      <div className="backlog">
        {tasks
          .filter(
            t =>
              t.status === "backlog" &&
              t.title.toLowerCase().includes(search.toLowerCase())
          )
          .map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onDragStart={onDragStart}
              deleteTask={deleteTask}
              openTask={openTask}
            />
          ))}
      </div>
    </div>
  );
}
