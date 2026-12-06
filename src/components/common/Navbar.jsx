
import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, CalendarDays } from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // =================================
  // NAVBAR SCROLL DETECTION
  // =================================

  useEffect(() => {
    const updateNavbar = (event) => {
      const target = event?.target;

      const scrollPosition = Math.max(
        window.scrollY || 0,
        window.pageYOffset || 0,
        document.documentElement.scrollTop || 0,
        document.body.scrollTop || 0,
        target?.scrollTop || 0
      );

      const scrolled = scrollPosition > 50;

      setIsScrolled((previous) =>
        previous === scrolled ? previous : scrolled
      );
    };

    // Initial scroll position
    updateNavbar();

    // Window scroll listener
    window.addEventListener("scroll", updateNavbar, {
      passive: true,
    });

    // Document scroll listener
    document.addEventListener("scroll", updateNavbar, {
      passive: true,
      capture: true,
    });

    // Resize listener
    window.addEventListener("resize", updateNavbar);

    return () => {
      window.removeEventListener("scroll", updateNavbar);
      document.removeEventListener("scroll", updateNavbar, true);
      window.removeEventListener("resize", updateNavbar);
    };
  }, []);

  // =================================
  // NAVIGATION LINKS
  // =================================

  const navLinks = [
    { name: "Home", path: "/", end: true },
    { name: "Destinations", path: "/destinations" },
    { name: "Tour Packages", path: "/packages" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact", path: "/contact" },
  ];

  // =================================
  // CLOSE MOBILE MENU
  // =================================

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`navbar ${isScrolled ? "scrolled" : ""}`}
    >
      <div className="navbar-container">

        {/* LOGO */}

        <Link
          to="/"
          className="navbar-logo"
          onClick={closeMenu}
        >
          <span className="logo-icon">
            <img
              src="/images/explore-bangladesh-logo.png"
              alt="Explore Bangladesh Logo"
              className="logo-image"
            />
          </span>

          <span className="logo-text">
            <span>Explore</span>
            <strong>Bangladesh</strong>
          </span>
        </Link>

        {/* NAVIGATION */}

        <nav
          className={`nav-links ${menuOpen ? "active" : ""}`}
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              end={link.end}
              onClick={closeMenu}
              className={({ isActive }) =>
                isActive ? "active-link" : ""
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* BOOKING BUTTON */}

        <Link
          to="/booking"
          className="nav-book-btn"
          onClick={closeMenu}
        >
          <CalendarDays size={24} />
          <span>Book a Trip</span>
        </Link>

        {/* MOBILE MENU BUTTON */}

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <X size={27} />
          ) : (
            <Menu size={27} />
          )}
        </button>

      </div>
    </header>
  );
}

export default Navbar;
