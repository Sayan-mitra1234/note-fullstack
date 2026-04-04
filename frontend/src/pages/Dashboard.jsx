import { useEffect, useState } from "react";
import API from "../api";

export default function Dashboard() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchNotes = async () => {
    try {
      const res = await API.get("/note/getNote");
      setNotes(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const createNote = async () => {
    if (!text.trim()) return;
      setLoading(true)

    try {
      await API.post("/note/create", {
        title: text,
        description: text,
      });
      setText("");
      fetchNotes();
    } catch (err) {
      console.error(err);
    } finally{
      setLoading(false)
    }
  };

  const deleteNote = async (id) => {
    try {
      await API.delete(`/note/deletenote/${id}`);
      fetchNotes();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2>Notes</h2>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write note..."
      />
      <button onClick={createNote} disabled={loading}>{loading ? "adding" : "add"}</button>

      {notes.map((note) => (
        <div key={note._id}>
          <p>{note.title}</p>
          {/* <p>{note.description}</p> */}
          <button onClick={() => deleteNote(note._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}