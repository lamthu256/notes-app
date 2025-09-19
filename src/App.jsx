import React, { useState, useEffect } from "react";
import NoteEditor from "./NoteEditor";
import NoteList from "./NoteList";
import "./index.css";

function App() {
  // Load notes trực tiếp từ localStorage khi khởi tạo
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem("notes");
    return savedNotes ? JSON.parse(savedNotes) : [];
  });

  const [editingNote, setEditingNote] = useState(null);
  const [editingIndex, setEditingIndex] = useState(null);

  // Mỗi khi notes thay đổi thì lưu lại vào localStorage
  useEffect(() => {
    const savedNotes = localStorage.getItem("notes");
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes));
    }
  }, []);

  // Mỗi khi notes thay đổi → lưu vào localStorage
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const handleAdd = (note) => {
    if (editingIndex !== null) {
      // Cập nhật note đang sửa
      const updated = [...notes];
      updated[editingIndex] = {
        ...note,
        createdAt: notes[editingIndex].createdAt,
      };
      setNotes(updated);
      setEditingIndex(null);
      setEditingNote(null);
    } else {
      // Thêm mới note
      setNotes([{ ...note, createdAt: new Date() }, ...notes]);
    }
  };

  const handleDelete = (index) => {
    const updated = notes.filter((_, i) => i !== index);
    setNotes(updated);
  };

  const handleEdit = (note, index) => {
    setEditingNote(note);
    setEditingIndex(index);
  };

  return (
    <div className="app">
      <h1>📝 Notes App</h1>
      <NoteEditor onAdd={handleAdd} editingNote={editingNote} />
      <NoteList notes={notes} onDelete={handleDelete} onEdit={handleEdit} />
    </div>
  );
}

export default App;
