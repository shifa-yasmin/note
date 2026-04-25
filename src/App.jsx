import { useEffect, useState } from "react";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";
import SearchFilter from "./components/SearchFilter";

function App() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");
  const [showArchived, setShowArchived] = useState(false);
  const [editNote, setEditNote] = useState(null);

  // Load notes from localStorage
  useEffect(() => {
    const savedNotes = localStorage.getItem("notes");
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes));
    }
  }, []);

  // Save notes to localStorage
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = (note) => {
    const duplicate = notes.find(
      (n) => n.title === note.title && n.content === note.content
    );

    if (duplicate) {
      alert("Duplicate note not allowed");
      return;
    }

    const newNote = {
      ...note,
      id: Date.now(),
      archived: false,
      createdAt: new Date().toLocaleString(),
    };

    setNotes([newNote, ...notes]);
  };

  const updateNote = (updatedNote) => {
    const updatedNotes = notes.map((note) =>
      note.id === updatedNote.id
        ? {
            ...updatedNote,
            updatedAt: new Date().toLocaleString(),
          }
        : note
    );

    setNotes(updatedNotes);
    setEditNote(null);
  };

  const deleteNote = (id) => {
    if (window.confirm("Are you sure?")) {
      setNotes(notes.filter((note) => note.id !== id));
    }
  };

  const toggleArchive = (id) => {
    setNotes(
      notes.map((note) =>
        note.id === id ? { ...note, archived: !note.archived } : note
      )
    );
  };

  const clearAllNotes = () => {
    if (window.confirm("Clear all notes?")) {
      localStorage.removeItem("notes");
      setNotes([]);
    }
  };

  const filteredNotes = notes.filter((note) => {
    const matchesArchive = note.archived === showArchived;

    const matchesSearch =
      note.title.toLowerCase().includes(search.toLowerCase()) ||
      note.content.toLowerCase().includes(search.toLowerCase());

    return matchesArchive && matchesSearch;
  });

  return (
    <div className="bg-gray-900 min-h-screen text-white p-6">
      <h1 className="text-3xl font-bold text-purple-500 mb-6">
        Notes App 
      </h1>

      <SearchFilter
        search={search}
        setSearch={setSearch}
        showArchived={showArchived}
        setShowArchived={setShowArchived}
        clearAllNotes={clearAllNotes}
      />

      <NoteForm
        addNote={addNote}
        updateNote={updateNote}
        editNote={editNote}
      />

      <NoteList
        notes={filteredNotes}
        deleteNote={deleteNote}
        toggleArchive={toggleArchive}
        setEditNote={setEditNote}
      />
    </div>
  );
}

export default App;