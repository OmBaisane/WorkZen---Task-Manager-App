function FilterBar({ filter, setFilter, darkMode }) {
  return (
    <div
      className={`flex justify-between gap-2 mb-4 ${darkMode ? "text-white" : ""}`}
    >
      <button
        onClick={() => setFilter("all")}
        className={
          filter === "all"
            ? "w-full bg-blue-500 text-white px-3 py-1 rounded-md cursor-pointer"
            : "w-full border px-3 py-1 rounded-md cursor-pointer hover:bg-gray-300 hover:text-black active:scale-95 transition"
        }
      >
        All
      </button>
      <button
        onClick={() => setFilter("completed")}
        className={
          filter === "completed"
            ? "w-full bg-blue-500 text-white px-3 py-1 rounded-md cursor-pointer"
            : "w-full border px-3 py-1 rounded-md cursor-pointer hover:bg-gray-300 hover:text-black active:scale-95 transition"
        }
      >
        Completed
      </button>
      <button
        onClick={() => setFilter("pending")}
        className={
          filter === "pending"
            ? "w-full bg-blue-500 text-white px-3 py-1 rounded-md cursor-pointer"
            : "w-full border px-3 py-1 rounded-md cursor-pointer hover:bg-gray-300 hover:text-black active:scale-95 transition"
        }
      >
        Pending
      </button>
    </div>
  );
}

export default FilterBar;
