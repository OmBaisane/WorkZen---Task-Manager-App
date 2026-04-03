import { useEffect, useState } from "react";
import FilterBar from "../components/FilterBar";
import TaskInput from "../components/TaskInput";
import TaskList from "../components/TaskList";

function Home() {
  const [task, setTask] = useState({
    title: "",
    description: "",
    completed: false,
  });
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem("tasks");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [editIndex, setEditIndex] = useState(null);
  const [filter, setFilter] = useState("all");
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function addTask() {
    if (!task.title.trim() || !task.description.trim()) return;

    if (editIndex !== null) {
      const updated = tasks.map((t, i) => (i === editIndex ? task : t));
      setTasks(updated);
      setEditIndex(null);
      setTask({
        title: "",
        description: "",
        completed: false,
      });
    } else {
      setTasks((prev) => [...prev, task]);
      setTask({
        title: "",
        description: "",
        completed: false,
      });
    }
  }

  function deleteTask(index) {
    const updated = tasks.filter((_, i) => i !== index);
    setTasks(updated);
  }

  function editTask(index) {
    setEditIndex(index);
    setTask({ ...tasks[index] });
  }

  function toggleComplete(index) {
    const updated = tasks.map((t, i) => {
      if (i === index) {
        return { ...t, completed: !t.completed };
      }
      return t;
    });

    setTasks(updated);
  }

  const filteredTasks = tasks.filter((t) => {
    if (filter === "completed") return t.completed;
    if (filter === "pending") return !t.completed;
    return true;
  });

  return (
    <div
      className={`min-h-screen flex justify-center items-center ${darkMode ? "bg-gray-900" : "bg-gray-100"}`}
    >
      <div
        className={`w-full max-w-md p-6 rounded-2xl shadow-lg ${darkMode ? "bg-gray-800" : "bg-white"}`}
      >
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="flex justify-self-end mb-4 px-3 py-1 rounded cursor-pointer text-white bg-gray-400 hover:bg-gray-500 active:scale-95 transition"
        >
          {darkMode ? "Light" : "Dark"}
        </button>
        <h2
          className={`text-3xl font-bold text-center mb-6 ${darkMode ? "text-gray-300" : "text-gray-800"}`}
        >
          WorkZen
        </h2>

        <TaskInput
          task={task}
          setTask={setTask}
          addTask={addTask}
          editIndex={editIndex}
          darkMode={darkMode}
        />

        <FilterBar filter={filter} setFilter={setFilter} darkMode={darkMode} />

        <TaskList
          tasks={filteredTasks}
          editTask={editTask}
          toggleComplete={toggleComplete}
          darkMode={darkMode}
          deleteTask={deleteTask}
        />
      </div>
    </div>
  );
}

export default Home;
