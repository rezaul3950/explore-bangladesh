
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  MessageCircle,
  Compass,
  MapPin,
  Sparkles,
} from "lucide-react";

import "../../styles/home-contact.css";

function HomeContactSection() {
  return (
    <section className="home-contact" id="contact">
      {/* Background */}
      <div className="home-contact-background" />
      <div className="home-contact-shade" />

      {/* Decorative Elements */}
      <div className="home-contact-glow home-contact-glow-one" />
      <div className="home-contact-glow home-contact-glow-two" />

      <div className="home-contact-container">

        {/* Left Content */}
        <motion.div
          className="home-contact-left"
          initial={{ opacity: 0, y: 45 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
        >
          <div className="home-contact-label">
            <Sparkles size={14} />
            YOUR JOURNEY BEGINS HERE
          </div>

          <h2>
            Let's Make Your
            <br />
            Next Journey
            <br />
            <span>Unforgettable.</span>
          </h2>

          <p className="home-contact-description">
            Every beautiful journey starts with a conversation.
            Tell us what you dream of exploring, and let's discover
            the beauty of Bangladesh together.
          </p>

          <div className="home-contact-buttons">
            <Link
              to="/contact"
              className="home-contact-button-primary"
            >
              <MessageCircle size={18} />
              Start a Conversation
              <ArrowUpRight size={18} />
            </Link>

            <Link
              to="/destinations"
              className="home-contact-button-secondary"
            >
              <Compass size={18} />
              Explore Places
            </Link>
          </div>

          <div className="home-contact-location">
            <MapPin size={16} />
            <span>Discover the beauty of Bangladesh</span>
          </div>
        </motion.div>

        {/* Right Visual Card */}
        <motion.div
          className="home-contact-right"
          initial={{ opacity: 0, x: 55, scale: 0.94 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, delay: 0.15 }}
        >
          <div className="home-contact-visual-card">

            <div className="home-contact-visual-top">
              <span>EXPLORE BANGLADESH</span>
              <span className="home-contact-live-dot" />
            </div>

            <div className="home-contact-visual-center">

              {/* Explore Bangladesh Logo */}
              <div className="home-contact-logo-wrapper">
                <img
                  src="/images/explore-bangladesh-logo.png"
                  alt="Explore Bangladesh Logo"
                  className="home-contact-logo"
                />
              </div>

              <span className="home-contact-discover">
                DISCOVER MORE
              </span>

              <h3>
                Beautiful
                <br />
                <span>Bangladesh</span>
              </h3>

              <p>
                One destination. Endless memories.
              </p>
            </div>

            <div className="home-contact-visual-bottom">
              <span>TRAVEL WITH PURPOSE</span>
              <span>01 — 64 DISTRICTS</span>
            </div>

          </div>

          <div className="home-contact-floating-tag">
            <Sparkles size={16} />
            <div>
              <strong>Make Memories</strong>
              <span>Explore something beautiful</span>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Bottom Decorative Line */}
      <div className="home-contact-bottom-line">
        <span />
        <p>DISCOVER · EXPLORE · EXPERIENCE</p>
        <span />
      </div>
    </section>
  );
}

export default HomeContactSection;
