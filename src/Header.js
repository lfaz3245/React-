import React from "react";

function Header({ toggleTheme, darkMode }) {
  return (
    <header className="header">
      <h2>👾 Minha To Do List 🕹️</h2>
      <button onClick={toggleTheme} className="theme-btn">
        {darkMode ? "🌞 Claro" : "🌙 Escuro"}
      </button>
    </header>
  );
}

export default Header;
