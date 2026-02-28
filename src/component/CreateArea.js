import React, { useState } from "react";

function CreateArea(props) {
  const [note, setNote] = useState({ title: "", content: "" });

  function handleChange(event) {
    const { name, value } = event.target;
    setNote((prevNote) => ({
      ...prevNote,
      [name]: value
    }));
  }

  function submitNote(event) {
    event.preventDefault();
    if (note.title.trim() || note.content.trim()) {
      props.onAdd(note);
      setNote({ title: "", content: "" });
    }
  }

  const formStyle = {
    width: "350px",
    backgroundColor: "#fff",
    padding: "15px",
    margin: "20px auto",
    borderRadius: "10px",
    boxShadow: "2px 2px 10px rgba(0, 0, 0, 0.2)",
    display: "flex",
    flexDirection: "column",
  };

  const inputStyle = {
    border: "none",
    outline: "none",
    fontSize: "1rem",
    padding: "10px",
    marginBottom: "8px",
    borderBottom: "2px solid #ddd",
  };

  const textAreaStyle = {
    ...inputStyle,
    resize: "none",
    minHeight: "80px",
  };

  const buttonStyle = {
    backgroundColor: "#28a745",
    color: "#fff",
    fontSize: "1rem",
    border: "none",
    padding: "10px",
    borderRadius: "5px",
    cursor: "pointer",
    marginTop: "10px",
    transition: "0.3s",
  };

  return (
    <div>
      <form style={formStyle}>
        <input
          name="title"
          onChange={handleChange}
          value={note.title}
          placeholder="Title"
          style={inputStyle}
        />
        <textarea
          name="content"
          onChange={handleChange}
          value={note.content}
          placeholder="Take a note..."
          rows="3"
          style={textAreaStyle}
        />
        <button onClick={submitNote} style={buttonStyle}>
          Add Note
        </button>
      </form>
    </div>
  );
}

export default CreateArea;
