import { useEffect, useState } from "react";
import API from "../api";

export default function Dashboard() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");

  const fetchNotes = async () => {
    const res = await API.get("/note/getNote");
    setNotes(res.data);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const createNote = async () => {
    await API.post("/note/create", { text });
    setText("");
    fetchNotes();
  };

  const deleteNote = async (id) => {
    await API.delete(`/note/deletenote/${id}`);
    fetchNotes();
  };

  return (
    <div>
      <h2>Notes</h2>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write note..."
      />
      <button onClick={createNote}>Add</button>

      {notes.map((note) => (
        <div key={note._id}>
          <p>{note.text}</p>
          <button onClick={() => deleteNote(note._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}