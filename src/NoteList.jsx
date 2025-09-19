import React from "react";

function NoteList({ notes, onDelete, onEdit }) {
  return (
    <div className="note-list">
      {notes.length === 0 ? (
        <p>No notes yet. Start writing!</p>
      ) : (
        notes.map((note, index) => {
          // Lấy dòng đầu tiên làm preview
          const preview = note.content
            .split("<br>")[0]
            .replace(/<[^>]+>/g, "") // loại bỏ tag HTML
            .slice(0, 50); // giới hạn ký tự hiển thị

          return (
            <div
              className="note"
              key={index}
              onClick={() => onEdit(note, index)} // click để edit
            >
              {/* Preview */}

              <div className="note-preview">
                {<b>{preview}</b> || "(Empty note)"}
              </div>

              {/* Footer: thời gian + nút Delete */}
              <div className="note-footer">
                <small>
                  {note.createdAt
                    ? new Date(note.createdAt).toLocaleString()
                    : ""}
                </small>
                <button
                  className="delete-btn"
                  onClick={(e) => {
                    e.stopPropagation(); // tránh trigger onClick của note
                    onDelete(index);
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}

export default NoteList;
