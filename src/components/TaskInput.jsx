function TaskInput({ task, setTask, addTask, editIndex, darkMode }) {
  return (
    <div className="mb-4">
      <input
        type="text"
        placeholder="Enter task title..."
        name="title"
        value={task.title}
        onChange={(e) =>
          setTask((prev) => ({
            ...prev,
            title: e.target.value,
          }))
        }
        className={`w-full border p-3 rounded-lg mb-2 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent ${darkMode ? "text-zinc-200" : "text-zinc-900"}`}
      />
      <input
        type="text"
        placeholder="Enter task description..."
        name="description"
        value={task.description}
        onChange={(e) =>
          setTask((prev) => ({
            ...prev,
            description: e.target.value,
          }))
        }
        className={`w-full border p-3 rounded-lg mb-2 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent ${darkMode ? "text-zinc-200" : "text-zinc-900"}`}
      />
      <button
        type="button"
        onClick={addTask}
        className="w-full bg-blue-500 text-white py-2 rounded-lg  cursor-pointer hover:bg-blue-600 active:scale-95 transition"
      >
        {editIndex === null ? "Add Task" : "Update Task"}
      </button>
    </div>
  );
}

export default TaskInput;
