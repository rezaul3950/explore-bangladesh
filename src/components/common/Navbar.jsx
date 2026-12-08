
import { useState, useEffect } from "react";
import { NavLink, Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, CalendarDays } from "lucide-react";

import BookingModal from "./BookingModal";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollActivePath, setScrollActivePath] = useState("/");
  const [bookingOpen, setBookingOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === "/";

  // NAVBAR SCROLL DETECTION
  useEffect(() => {
    const updateNavbar = () => {
      setIsScrolled(window.scrollY > 50);
    };

    updateNavbar();

    window.addEventListener("scroll", updateNavbar, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", updateNavbar);
    };
  }, []);

  // HOME PAGE SCROLL SPY
  useEffect(() => {
    if (!isHomePage) {
      setScrollActivePath(location.pathname);
      return;
    }

    setScrollActivePath("/");

    const sectionLinks = [
      { id: "destinations", path: "/destinations" },
      { id: "packages", path: "/packages" },
      { id: "gallery", path: "/gallery" },
      { id: "contact", path: "/contact" },
    ];

    const sections = sectionLinks
      .map((item) => ({
        ...item,
        element: document.getElementById(item.id),
      }))
      .filter((item) => item.element);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
          );

        if (visibleSections.length > 0) {
          const activeSection = sections.find(
            (item) => item.element === visibleSections[0].target
          );

          if (activeSection) {
            setScrollActivePath(activeSection.path);
          }
        }
      },
      {
        root: null,
        rootMargin: "-20% 0px -65% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => {
      observer.observe(section.element);
    });

    const handleScroll = () => {
      if (window.scrollY < 350) {
        setScrollActivePath("/");
      }
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isHomePage, location.pathname]);

  // NAVIGATION LINKS
  const navLinks = [
    { name: "Home", path: "/", end: true },
    { name: "Destinations", path: "/destinations" },
    { name: "Tour Packages", path: "/packages" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact", path: "/contact" },
  ];

  const closeMenu = () => {
    setMenuOpen(false);
  };

  // HOME NAVIGATION FIX
  const handleHomeClick = (event) => {
    closeMenu();

    if (location.pathname === "/") {
      event.preventDefault();

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

      setScrollActivePath("/");
    }
  };

  const openBooking = () => {
    closeMenu();
    setBookingOpen(true);
  };

  const closeBooking = () => {
    setBookingOpen(false);
  };

  return (
    <>
      <header className={`navbar ${isScrolled ? "scrolled" : ""}`}>
        <div className="navbar-container">

          {/* LOGO */}
          <Link
            to="/"
            className="navbar-logo"
            onClick={(event) => {
              closeMenu();

              if (location.pathname === "/") {
                event.preventDefault();

                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                });

                setScrollActivePath("/");
              }
            }}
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
          <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
            {navLinks.map((link) => {
              const isActive = isHomePage
                ? scrollActivePath === link.path
                : link.path === location.pathname;

              return (
                <NavLink
                  key={link.name}
                  to={link.path}
                  end={link.end}
                  onClick={(event) => {
                    if (link.path === "/") {
                      handleHomeClick(event);
                    } else {
                      closeMenu();
                    }
                  }}
                  className={isActive ? "active-link" : ""}
                >
                  {link.name}
                </NavLink>
              );
            })}
          </nav>

          {/* BOOKING BUTTON */}
          <button
            type="button"
            className="nav-book-btn"
            onClick={openBooking}
            aria-haspopup="dialog"
            aria-expanded={bookingOpen}
          >
            <CalendarDays size={22} />
            <span>Book a Trip</span>
          </button>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            className="menu-toggle"
            onClick={() => setMenuOpen((previous) => !previous)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={27} /> : <Menu size={27} />}
          </button>

        </div>
      </header>

      {/* BOOKING POPUP */}
      <BookingModal
        isOpen={bookingOpen}
        onClose={closeBooking}
      />
    </>
  );
}

export default Navbar;
