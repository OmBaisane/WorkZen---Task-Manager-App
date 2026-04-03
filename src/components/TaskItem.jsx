function TaskItem({
  task,
  index,
  editTask,
  toggleComplete,
  deleteTask,
  darkMode,
}) {
  return (
    <div
      className={`p-3 rounded-lg mb-2 shadow transition duration-200 hover:shadow-md hover:scale-[1.02] ${darkMode ? "bg-gray-900" : "bg-gray-50"}`}
    >
      <div className="flex justify-center flex-col gap-1">
        <p
          className={`${
            task.completed ? "line-through text-gray-400" : "font-bold"
          } ${darkMode ? "text-zinc-200" : "text-zinc-900"}`}
        >
          <span
            className={`${
              task.completed ? "line-through text-gray-400" : "font-semibold"
            } ${darkMode ? "text-zinc-200" : "text-zinc-900"}`}
          >
            {index + 1}.
          </span>{" "}
          {task.title}
        </p>
        <p
          className={`mb-2 ${
            task.completed ? "line-through text-gray-400" : "font-semibold"
          } ${darkMode ? "text-zinc-400" : "text-zinc-800"}`}
        >
          {task.description}
        </p>
      </div>
      <div className="flex justify-between gap-2">
        <button
          className="w-full bg-yellow-400 text-white p-2 rounded-lg cursor-pointer hover:bg-yellow-500 active:scale-95 transition"
          onClick={() => editTask(index)}
        >
          Edit
        </button>
        <button
          className="w-full bg-green-500 text-white p-2 rounded-lg cursor-pointer hover:bg-green-600 active:scale-95 transition"
          onClick={() => toggleComplete(index)}
        >
          {task.completed ? "Undo" : "Complete"}
        </button>
        <button
          className="w-full bg-red-500 text-white p-2 rounded-lg cursor-pointer hover:bg-red-600 active:scale-95 transition"
          onClick={() => deleteTask(index)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskItem;
