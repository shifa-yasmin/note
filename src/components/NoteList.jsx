import NoteCard from "./NoteCard";

function NoteList({ notes, deleteNote, toggleArchive, setEditNote }) {
  if (notes.length === 0) {
    return (
      <p className="text-gray-400 text-center mt-6">
        No notes found...
      </p>
    );
  }

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {notes.map((note) => (
        <NoteCard
          key={note.id}
          note={note}
          deleteNote={deleteNote}
          toggleArchive={toggleArchive}
          setEditNote={setEditNote}
        />
      ))}
    </div>
  );
}

export default NoteList;