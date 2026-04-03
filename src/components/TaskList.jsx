import TaskItem from "./TaskItem";

function TaskList({ tasks, editTask, toggleComplete, deleteTask, darkMode }) {
  return (
    <>
      {tasks.length === 0 && (
        <div className="text-center text-gray-400 mt-6">
          <p className="text-lg mb-1">No task yet</p>
          <p className="text-sm mb-2">Start by adding your first task</p>
        </div>
      )}

      <div
        className={`flex justify-between text-sm mb-2 rounded-md p-3 shadow transition duration-200 hover:shadow-md hover:scale-[1.02] ${darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-100 text-gray-900"}`}
      >
        <p>{tasks.filter((t) => !t.completed).length} Pendings</p>
        <p>{tasks.filter((t) => t.completed).length} Completed</p>
        <p>Total Tasks: {tasks.length} Tasks</p>
      </div>

      {tasks.map((t, i) => (
        <TaskItem
          key={i}
          task={t}
          index={i}
          editTask={editTask}
          toggleComplete={toggleComplete}
          darkMode={darkMode}
          deleteTask={deleteTask}
        />
      ))}
    </>
  );
}

export default TaskList;
