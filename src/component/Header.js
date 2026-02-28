import React from "react";

function Header() {
  const headerStyle = {
    backgroundColor: "#DAA520",  
    color: "white",             
    padding: "10px",           
    textAlign: "left",
    fontfamily: "McLaren",       
    width: "100%",              
    margin: "0",                
    fontSize: "1rem",          
    fontWeight: "bold",         
    letterSpacing: "5px",       
    textShadow: "2px 2px 4px rgba(0, 0, 0, 0.3)", 
    borderRadius: "4px",
    boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.3)", 
    transition: "transform 0.3s ease, color 0.3s ease",       
  };

  return (
    <header style={headerStyle}>
      <h1>Keeper</h1> {/* Styled header */}
    </header>
  );
}

export default Header;
