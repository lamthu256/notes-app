import React from "react";
import { marked } from "marked";

function NoteItem({ note, onDelete }) {
  return (
    <div className="note-item">
      <h3>{note.title}</h3>
      <div
        className="note-content"
        dangerouslySetInnerHTML={{ __html: marked(note.content) }}
      />
      <button onClick={() => onDelete(note.id)}>Delete</button>
    </div>
  );
}

export default NoteItem;
