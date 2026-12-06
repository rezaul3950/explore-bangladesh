
import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, Compass, CalendarDays } from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/", end: true },
    { name: "Destinations", path: "/destinations" },
    { name: "Tour Packages", path: "/packages" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <Link
          to="/"
          className="navbar-logo"
          onClick={() => setMenuOpen(false)}
        >
          <span className="logo-icon">
            <Compass size={68} strokeWidth={1.4} />
          </span>

          <span className="logo-text">
            <span>Explore</span>
            <strong>Bangladesh</strong>
          </span>
        </Link>

        {/* Navigation */}
        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              end={link.end}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                isActive ? "active-link" : ""
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* Booking Button */}
        <Link
          to="/booking"
          className="nav-book-btn"
          onClick={() => setMenuOpen(false)}
        >
          <CalendarDays size={24} />
          <span>Book a Trip</span>
        </Link>

        {/* Mobile Toggle */}
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={27} /> : <Menu size={27} />}
        </button>

      </div>
    </header>
  );
}

export default Navbar;
