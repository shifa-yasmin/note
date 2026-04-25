function SearchFilter({
  search,
  setSearch,
  showArchived,
  setShowArchived,
  clearAllNotes,
}) {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-6">
      <input
        type="text"
        placeholder="Search notes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="flex-1 p-2 rounded bg-gray-800 outline-none"
      />

      <button
        onClick={() => setShowArchived(!showArchived)}
        className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded"
      >
        {showArchived ? "Show Active" : "Show Archived"}
      </button>

      <button
        onClick={clearAllNotes}
        className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded"
      >
        Clear All
      </button>
    </div>
  );
}

export default SearchFilter;