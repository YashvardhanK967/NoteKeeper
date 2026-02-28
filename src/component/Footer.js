import React from "react";

function Footer() {
  const footerStyle = {
    position: "fixed", // Stays at the bottom
    bottom: "0", // Aligns to the bottom
    left: "0", // Ensures full width
    width: "100%", // Stretches across the page
    textAlign: "center", // Centers the text
    padding: "10px 0", // Adds spacing around text
    fontSize: "1rem", // Readable text size
    fontWeight: "bold", // Bold text for emphasis
    background: "none", // Ensures no background
    border: "none", // Removes any unwanted border
    boxShadow: "none", // Removes any shadow
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer style={footerStyle}>
      <p>Copyright © {currentYear}</p>
    </footer>
  );
}

export default Footer;
