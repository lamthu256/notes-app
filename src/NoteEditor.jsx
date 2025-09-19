import React, { useEffect, useRef } from "react";

function NoteEditor({ onAdd, editingNote }) {
  const editorRef = useRef(null);

  useEffect(() => {
    if (editingNote) {
      editorRef.current.innerHTML = editingNote.content;
    }
  }, [editingNote]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const content = editorRef.current.innerHTML;
    if (!content.trim()) return;

    onAdd({ content });
    editorRef.current.innerHTML = "";
  };

  const formatText = (command) => {
    document.execCommand(command, false, null);
    editorRef.current.focus();
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      document.execCommand("insertLineBreak");
    }
  };

  return (
    <form className="note-editor" onSubmit={handleSubmit}>
      {/* Toolbar */}
      <div className="toolbar">
        <button type="button" onClick={() => formatText("bold")}>
          <b>B</b>
        </button>
        <button type="button" onClick={() => formatText("italic")}>
          <i>I</i>
        </button>
        <button type="button" onClick={() => formatText("underline")}>
          <u>U</u>
        </button>
        <button type="button" onClick={() => formatText("insertUnorderedList")}>
          • List
        </button>
      </div>

      {/* Editor */}
      <div
        ref={editorRef}
        className="editor"
        contentEditable={true}
        suppressContentEditableWarning={true}
        placeholder="Write your note here..."
        onKeyDown={handleKeyDown}
      />

      <button type="submit">{editingNote ? "Update Note" : "Add Note"}</button>
    </form>
  );
}

export default NoteEditor;
