import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Header.css";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="re-header">

      {/* Logo + Brand */}
      <div className="re-logo-section">
        <h1 className="re-title">Royal Enfield</h1>
      </div>

      {/* Navigation */}
      <nav className={open ? "re-nav active" : "re-nav"}>
        <Link to="/" onClick={() => setOpen(false)}>Home</Link>
        <Link to="/about" onClick={() => setOpen(false)}>About</Link>
        <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>
      </nav>

      {/* Mobile Menu Button */}
      <button className="re-menu-btn" onClick={() => setOpen(!open)}>
        ☰
      </button>
    </header>
  );
}
