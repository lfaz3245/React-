import React from "react";

function Footer() {
  return (
    <footer className="footer">
      <p>Feito em React</p>
      <small>
        &copy; {new Date().getFullYear()} - Elifaz Emanuel | 
        <a href="https://github.com/seuusuario" target="_blank" rel="noreferrer"> GitHub</a>
      </small>
    </footer>
  );
}

export default Footer;