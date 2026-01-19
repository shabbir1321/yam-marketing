import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import "./Navbar.css";

export default function Navbar() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      {/* LEFT LINKS (DESKTOP) */}
      <ul className="nav-left">
        <li className={isActive("/products") ? "active" : ""}>
          <Link to="/products">Products</Link>
        </li>
        <li>New Release</li>
      </ul>

      {/* LOGO */}
      <Link to="/" className="nav-logo" onClick={closeMenu}>
        YAM Marketing
      </Link>

      {/* RIGHT LINKS (DESKTOP) */}
      <ul className="nav-right">
        <li className={isActive("/") ? "active" : ""}>
          <Link to="/" onClick={closeMenu}>Home</Link>
        </li>
        <li className={isActive("/about") ? "active" : ""}>
          <Link to="/about" onClick={closeMenu}>About</Link>
        </li>
        <li className={isActive("/contact") ? "active" : ""}>
          <Link to="/contact" onClick={closeMenu}>Contact</Link>
        </li>
      </ul>

      {/* HAMBURGER ICON (MOBILE) */}
      <div
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? "✕" : "☰"}
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="mobile-menu">
          <Link to="/" onClick={closeMenu}>Home</Link>
          <Link to="/products" onClick={closeMenu}>Products</Link>
          <Link to="/about" onClick={closeMenu}>About</Link>
          <Link to="/contact" onClick={closeMenu}>Contact</Link>
        </div>
      )}
    </nav>
  );
}
