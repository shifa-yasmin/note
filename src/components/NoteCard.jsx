function NoteCard({ note, deleteNote, toggleArchive, setEditNote }) {
  return (
    <div className={`${note.color} p-4 rounded-xl shadow-lg`}>
      <h2 className="font-bold text-purple-400">
        {note.title || "Untitled"}
      </h2>

      <p className="mt-2 text-gray-200">{note.content}</p>

      <p className="text-xs text-gray-400 mt-2">
        {note.updatedAt || note.createdAt}
      </p>

      <div className="flex gap-2 mt-3">
        <button
          onClick={() => setEditNote(note)}
          className="text-sm bg-purple-600 px-2 py-1 rounded"
        >
          Edit
        </button>

        <button
          onClick={() => deleteNote(note.id)}
          className="text-sm bg-red-600 px-2 py-1 rounded"
        >
          Delete
        </button>

        <button
          onClick={() => toggleArchive(note.id)}
          className="text-sm bg-gray-700 px-2 py-1 rounded"
        >
          {note.archived ? "Unarchive" : "Archive"}
        </button>
      </div>
    </div>
  );
}

export default NoteCard;