import React from "react";

function Note(props) {
  const noteStyle = {
    border: "2px solid #555",
    borderRadius: "12px",
    padding: "15px",
    margin: "10px",
    backgroundColor: "#fff",
    boxShadow: "4px 4px 12px rgba(0, 0, 0, 0.15)",
    maxWidth: "280px",
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    minHeight: "140px",
    position: "relative", // Needed for button positioning
  };

  const headingStyle = {
    marginBottom: "8px",
    fontSize: "1.3rem",
    fontWeight: "bold",
    color: "#333",
  };

  const paragraphStyle = {
    fontSize: "1rem",
    color: "#555",
  };

  const deleteButtonStyle = {
    backgroundColor: "transparent",
    color: "#ff4d4d",
    border: "none",
    fontSize: "1.2rem",
    cursor: "pointer",
    position: "absolute",
    top: "5px",
    right: "10px",
  };

  return (
    <div style={noteStyle}>
      <button 
        onClick={() => props.onDelete(props.id)} 
        style={deleteButtonStyle}
      >
        ✖
      </button>
      <h2 style={headingStyle}>{props.title}</h2>
      <p style={paragraphStyle}>{props.content}</p>
    </div>
  );
}

export default Note;
