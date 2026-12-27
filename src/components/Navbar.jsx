import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <a href="#" className="logo">
        <svg
          className="logo-icon"
          viewBox="0 0 100 100"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M50 39 C36 27 23 27 12 32
         V72 C27 67 39 70 50 81
         C61 70 73 67 88 72
         V32 C77 27 64 27 50 39Z"
            stroke="#28666E"
            strokeWidth="5"
            strokeLinejoin="round"
          />

          <path
            d="M50 39 V81"
            stroke="#28666E"
            strokeWidth="4"
            strokeLinecap="round"
          />

          <path
            d="M50 39 C43 22 27 14 12 18
         C27 18 42 25 50 39Z"
            fill="#E88B7C"
          />

          <path
            d="M50 39 C57 22 73 14 88 18
         C73 18 58 25 50 39Z"
            fill="#28666E"
          />

          <path
            d="M21 46 Q33 44 42 52
         M21 57 Q33 55 42 63
         M79 46 Q67 44 58 52
         M79 57 Q67 55 58 63"
            stroke="#28666E"
            strokeWidth="2"
            strokeLinecap="round"
            opacity=".6"
          />
        </svg>

        <span>BookNest</span>
      </a>

      <button
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
      >
        {menuOpen ? (
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        ) : (
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        )}
      </button>

      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        <a href="#" onClick={() => setMenuOpen(false)}>
          Home
        </a>
        <a href="#books" onClick={() => setMenuOpen(false)}>
          Books
        </a>
        <a href="#about" onClick={() => setMenuOpen(false)}>
          About
        </a>
        <a href="#contact" onClick={() => setMenuOpen(false)}>
          Contact
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
