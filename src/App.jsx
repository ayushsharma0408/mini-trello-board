import { useEffect, useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import Board from "./components/Board";
import TaskDetailsModal from "./components/AddTaskModal";
import tasksData from "./data/tasks.json";
import "./index.css";

export default function App() {
  //  STATE 
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedTask, setSelectedTask] = useState(null);

  // LOAD (PERSISTENCE RULE #1) 
  useEffect(() => {
    const stored = localStorage.getItem("mini-trello");

    if (stored) {
      setTasks(JSON.parse(stored));
    } else {
      setTasks(tasksData); 
    }
  }, []);

  // SAVE (PERSISTENCE RULE #2) 
  useEffect(() => {
    if (tasks.length > 0) {
      localStorage.setItem("mini-trello", JSON.stringify(tasks));
    }
  }, [tasks]);

  //  ADD TASK 
  const addTask = (title) => {
    setTasks((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        title,
        description: "",
        priority: "low",
        dueDate: "",
        status: "backlog",
      },
    ]);
  };

  // DELETE TASK 
  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  //  UPDATE TASK (MODAL SAVE) 
  const updateTask = (updatedTask) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === updatedTask.id ? updatedTask : task
      )
    );
    setSelectedTask(null);
  };

  // DRAG START 
  const onDragStart = (e, id) => {
    e.dataTransfer.setData("taskId", id);
  };

  // DROP (MOVE COLUMN) 
  const onDrop = (e, status) => {
    const id = e.dataTransfer.getData("taskId");

    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, status } : task
      )
    );
  };

  //  REORDER (SAME COLUMN ONLY) 
  const reorderTask = (dragId, targetId) => {
    setTasks((prev) => {
      const dragged = prev.find((t) => t.id === dragId);
      const target = prev.find((t) => t.id === targetId);

      if (!dragged || !target) return prev;
      if (dragged.status !== target.status) return prev;

      const updated = [...prev];
      const fromIndex = updated.findIndex((t) => t.id === dragId);
      const toIndex = updated.findIndex((t) => t.id === targetId);

      const [moved] = updated.splice(fromIndex, 1);
      updated.splice(toIndex, 0, moved);

      return updated;
    });
  };

  // UI 
  return (
    <div className="app">
      <Header />

      <SearchBar
        search={search}
        setSearch={setSearch}
        tasks={tasks}
        addTask={addTask}
        onDragStart={onDragStart}
        deleteTask={deleteTask}
        openTask={setSelectedTask}
      />

      <Board
        tasks={tasks}
        onDrop={onDrop}
        onDragStart={onDragStart}
        reorderTask={reorderTask}
        deleteTask={deleteTask}
        openTask={setSelectedTask}
      />

      {selectedTask && (
        <TaskDetailsModal
          task={selectedTask}
          onSave={updateTask}
          onClose={() => setSelectedTask(null)}
        />
      )}
    </div>
  );
}

