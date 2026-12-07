
import { Link } from "react-router-dom";

import {
  MapPin,
  Phone,
  Mail,
  ArrowUpRight,
  Send,
  Heart,
  ArrowUp,
  Globe,
  Camera,
  Video,
  MessageCircle,
} from "lucide-react";

import "../../styles/footer.css";

function Footer() {
  // QUICK LINKS
  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "Destinations", path: "/destinations" },
    { name: "Tour Packages", path: "/packages" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact Us", path: "/contact" },
  ];

  // POPULAR DESTINATIONS
  const destinations = [
    {
      name: "Cox's Bazar",
      id: "coxsbazar",
    },
    {
      name: "Sajek Valley",
      id: "sajek-valley",
    },
    {
      name: "Sundarbans",
      id: "sundarbans",
    },
    {
      name: "Sylhet",
      id: "sylhet",
    },
    {
      name: "Bandarban",
      id: "bandarban",
    },
    {
      name: "Saint Martin's Island",
      id: "saint-martins-island",
    },
  ];

  // SOCIAL LINKS
  const socialLinks = [
    {
      icon: Globe,
      url: "https://facebook.com",
      label: "Facebook",
    },
    {
      icon: Camera,
      url: "https://instagram.com",
      label: "Instagram",
    },
    {
      icon: Video,
      url: "https://youtube.com",
      label: "YouTube",
    },
    {
      icon: MessageCircle,
      url: "https://twitter.com",
      label: "Twitter",
    },
  ];

  // BACK TO TOP
  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer">

      {/* BACKGROUND GLOW */}
      <div className="footer-glow footer-glow-one"></div>
      <div className="footer-glow footer-glow-two"></div>

      <div className="footer-container">

        {/* MAIN FOOTER */}
        <div className="footer-main">

          {/* BRAND SECTION */}
          <div className="footer-brand">

            {/* LOGO */}
            <Link to="/" className="footer-logo">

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

            {/* DESCRIPTION */}
            <p className="footer-brand-desc">
              Explore the beauty of Bangladesh with us.
              From breathtaking hills to endless beaches,
              discover extraordinary destinations and
              create memories that last forever.
            </p>

            {/* SOCIAL LINKS */}
            <div className="footer-socials">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="footer-social-link"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>

          </div>

          {/* QUICK LINKS */}
          <div className="footer-column">

            <h3>Quick Links</h3>

            <span className="footer-heading-line"></span>

            <ul>
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.path}>
                    <ArrowUpRight size={14} />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

          </div>

          {/* POPULAR PLACES */}
          <div className="footer-column">

            <h3>Popular Places</h3>

            <span className="footer-heading-line"></span>

            <ul>
              {destinations.map((place) => (
                <li key={place.id}>
                  <Link to={`/destinations#${place.id}`}>
                    <ArrowUpRight size={14} />
                    {place.name}
                  </Link>
                </li>
              ))}
            </ul>

          </div>

          {/* CONTACT INFORMATION */}
          <div className="footer-column footer-contact">

            <h3>Get In Touch</h3>

            <span className="footer-heading-line"></span>

            {/* LOCATION */}
            <div className="footer-contact-item">

              <span className="footer-contact-icon">
                <MapPin size={19} />
              </span>

              <div>
                <strong>Location</strong>
                <p>Bangladesh</p>
              </div>

            </div>

            {/* PHONE */}
            <div className="footer-contact-item">

              <span className="footer-contact-icon">
                <Phone size={19} />
              </span>

              <div>
                <strong>Phone</strong>
                <p>Contact us through our website</p>
              </div>

            </div>

            {/* EMAIL */}
            <div className="footer-contact-item">

              <span className="footer-contact-icon">
                <Mail size={19} />
              </span>

              <div>
                <strong>Email</strong>
                <p>Send us a message through Contact Us</p>
              </div>

            </div>

            {/* CONTACT BUTTON */}
            <Link
              to="/contact"
              className="footer-contact-btn"
            >
              Contact Us
              <Send size={15} />
            </Link>

          </div>

        </div>

        {/* FOOTER DIVIDER */}
        <div className="footer-divider"></div>

        {/* FOOTER BOTTOM */}
        <div className="footer-bottom">

          <p>
            © {new Date().getFullYear()} Explore Bangladesh.
            All Rights Reserved.
          </p>

          <p className="footer-made">
            Made with
            <Heart size={14} fill="currentColor" />
            for Bangladesh
          </p>

          {/* BACK TO TOP */}
          <button
            type="button"
            className="footer-back-top"
            onClick={handleBackToTop}
            aria-label="Back to top"
          >
            <ArrowUp size={19} />
          </button>

        </div>

      </div>

    </footer>
  );
}

export default Footer;
