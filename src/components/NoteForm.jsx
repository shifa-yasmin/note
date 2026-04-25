import { useEffect, useState } from "react";

function NoteForm({ addNote, updateNote, editNote }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [color, setColor] = useState("bg-gray-800");

  useEffect(() => {
    if (editNote) {
      setTitle(editNote.title || "");
      setContent(editNote.content || "");
      setColor(editNote.color || "bg-gray-800");
    } else {
      setTitle("");
      setContent("");
      setColor("bg-gray-800");
    }
  }, [editNote]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedTitle = title.trim();
    const trimmedContent = content.trim();

    if (!trimmedContent) {
      alert("Content cannot be empty");
      return;
    }

    if (trimmedTitle.length > 100) {
      alert("Title max 100 characters");
      return;
    }

    const noteData = {
      title: trimmedTitle,
      content: trimmedContent,
      color,
    };

    if (editNote) {
      updateNote({ ...editNote, ...noteData });
    } else {
      addNote(noteData);
    }

    setTitle("");
    setContent("");
    setColor("bg-gray-800");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gray-800 p-4 rounded-xl mb-6 space-y-3"
    >
      <input
        type="text"
        placeholder="Title (optional)"
        value={title}
        maxLength={100}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full p-2 rounded bg-gray-700 outline-none"
      />

      <textarea
        placeholder="Write your note..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="w-full p-2 rounded bg-gray-700 outline-none"
      />

      <div className="flex gap-2">
        {["bg-gray-800", "bg-purple-800", "bg-indigo-800"].map((c) => (
          <button
            type="button"
            key={c}
            onClick={() => setColor(c)}
            className={`${c} w-6 h-6 rounded-full ${
              color === c ? "ring-2 ring-white" : ""
            }`}
          />
        ))}
      </div>

      <button className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded">
        {editNote ? "Update Note" : "Add Note"}
      </button>
    </form>
  );
}

export default NoteForm;