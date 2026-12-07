
import { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageCircle,
  ArrowUpRight,
  Globe,
  Headphones
} from "lucide-react";

import "../styles/contact.css";

const contactInfo = [
  {
    icon: Phone,
    title: "Call Us",
    value: "+880 1XXX-XXXXXX",
    link: "tel:+8801XXXXXXXXX",
    description: "Talk directly with our team",
  },
  {
    icon: Mail,
    title: "Email Us",
    value: "hello@explorebangladesh.com",
    link: "mailto:hello@explorebangladesh.com",
    description: "Send us your travel questions",
  },
  {
    icon: MapPin,
    title: "Visit Us",
    value: "Dhaka, Bangladesh",
    link: "https://www.google.com/maps/search/?api=1&query=Dhaka+Bangladesh",
    description: "We are happy to meet you",
  },
  {
    icon: Clock,
    title: "Working Hours",
    value: "9:00 AM – 8:00 PM",
    link: null,
    description: "Saturday – Thursday",
  },
];

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    destination: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));

    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const mailSubject = encodeURIComponent(
      formData.subject || "Travel Inquiry - Explore Bangladesh"
    );

    const mailBody = encodeURIComponent(
      `Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Destination: ${formData.destination}

Message:
${formData.message}`
    );

    window.location.href =
      `mailto:hello@explorebangladesh.com?subject=${mailSubject}&body=${mailBody}`;

    setSubmitted(true);
  };

  return (
    <main className="contact-page">

      {/* HERO SECTION */}
      <section className="contact-hero">
        <div className="contact-hero-overlay"></div>

        <div className="contact-container contact-hero-content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="contact-eyebrow">
              <span></span>
              DISCOVER BANGLADESH
            </span>

            <h1>
              Let's Start Your
              <br />
              <span>Next Adventure.</span>
            </h1>

            <p>
              Have a question or planning your next journey?
              We are here to help you discover the beauty of Bangladesh.
            </p>

            <div className="contact-breadcrumb">
              <a href="/">Home</a>
              <span>/</span>
              <span>Contact</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* INTRO SECTION */}
      <section className="contact-intro section-padding">
        <div className="contact-container">
          <motion.div
            className="contact-intro-content"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="contact-section-tag">
              GET IN TOUCH
            </span>

            <h2>
              Every Great Journey
              <br />
              Starts With a <span>Conversation.</span>
            </h2>

            <p>
              Whether you need travel recommendations, tour information,
              or help planning your dream vacation, our team is ready
              to make your Bangladesh journey unforgettable.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CONTACT INFORMATION */}
      <section className="contact-info-section">
        <div className="contact-container">
          <div className="contact-info-grid">
            {contactInfo.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  className="contact-info-card"
                  key={item.title}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                >
                  <div className="contact-info-icon">
                    <Icon size={24} />
                  </div>

                  <h3>{item.title}</h3>

                  {item.link ? (
                    <a
                      href={item.link}
                      target={
                        item.link.startsWith("http")
                          ? "_blank"
                          : undefined
                      }
                      rel="noreferrer"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <strong>{item.value}</strong>
                  )}

                  <p>{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="contact-main-section section-padding">
        <div className="contact-container contact-main-grid">

          {/* LEFT CONTENT */}
          <motion.div
            className="contact-main-info"
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="contact-section-tag">
              LET'S PLAN TOGETHER
            </span>

            <h2>
              Tell Us About Your
              <br />
              <span>Dream Destination.</span>
            </h2>

            <p>
              Share your travel ideas with us. Whether it's a peaceful
              hill escape, a beach holiday, or a thrilling forest adventure,
              we'll help you plan your perfect experience.
            </p>

            <div className="contact-support-box">
              <div className="contact-support-icon">
                <Headphones size={27} />
              </div>

              <div>
                <h4>Need Quick Assistance?</h4>
                <p>
                  Our travel support team is ready to help.
                </p>

                <a href="mailto:hello@explorebangladesh.com">
                  Contact Support <ArrowUpRight size={15} />
                </a>
              </div>
            </div>

            {/* SOCIAL LINKS */}
            <div className="contact-social-area">
              <h4>Follow Our Journey</h4>

              <div className="contact-social-links">
                <a
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                >
                  <Globe size={19} />
                </a>

                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                >
                  <MessageCircle size={19} />
                </a>

                <a
                  href="https://wa.me/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp"
                >
                  <Phone size={19} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* FORM */}
          <motion.div
            className="contact-form-wrapper"
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="contact-form-heading">
              <span>CONTACT FORM</span>
              <h3>Send Us a Message</h3>
              <p>
                Fill in the details below and let's connect.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="contact-form"
            >
              <div className="contact-form-row">
                <div className="contact-input-group">
                  <label htmlFor="contact-name">
                    Full Name *
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-input-group">
                  <label htmlFor="contact-email">
                    Email Address *
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="contact-form-row">
                <div className="contact-input-group">
                  <label htmlFor="contact-phone">
                    Phone Number
                  </label>

                  <input
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    placeholder="+880 1XXXXXXXXX"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className="contact-input-group">
                  <label htmlFor="contact-subject">
                    Subject *
                  </label>

                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    placeholder="What is this about?"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="contact-input-group">
                <label htmlFor="contact-destination">
                  Preferred Destination
                </label>

                <select
                  id="contact-destination"
                  name="destination"
                  value={formData.destination}
                  onChange={handleChange}
                >
                  <option value="">Select a destination</option>
                  <option value="Cox's Bazar">Cox's Bazar</option>
                  <option value="Sajek Valley">Sajek Valley</option>
                  <option value="Sundarbans">Sundarbans</option>
                  <option value="Sylhet">Sylhet</option>
                  <option value="Bandarban">Bandarban</option>
                  <option value="Saint Martin's Island">
                    Saint Martin's Island
                  </option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="contact-input-group">
                <label htmlFor="contact-message">
                  Your Message *
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Tell us about your travel plans..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="contact-submit-btn"
              >
                Send Message
                <Send size={17} />
              </button>

              {submitted && (
                <p className="contact-success-message">
                  Your email application is being opened.
                  Please send the prepared message from your email client.
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </section>

      {/* LOCATION */}
      <section className="contact-location-section">
        <div className="contact-container">
          <div className="contact-location-heading">
            <span className="contact-section-tag">
              FIND OUR LOCATION
            </span>

            <h2>
              We're Here in <span>Bangladesh.</span>
            </h2>

            <p>
              Let's connect and plan your next adventure together.
            </p>
          </div>

          <div className="contact-map-wrapper">
            <iframe
              title="Explore Bangladesh Location"
              src="https://www.google.com/maps?q=Dhaka,Bangladesh&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="contact-cta-section">
        <div className="contact-container">
          <motion.div
            className="contact-cta-content"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span>YOUR NEXT ADVENTURE AWAITS</span>

            <h2>
              Explore More. Experience More.
              <br />
              <span>Discover Bangladesh.</span>
            </h2>

            <p>
              From the world's longest sea beach to the green hills
              and beautiful forests, your journey starts here.
            </p>

            <a
              href="/destinations"
              className="contact-cta-btn"
            >
              Explore Destinations
              <ArrowUpRight size={18} />
            </a>
          </motion.div>
        </div>
      </section>

    </main>
  );
}

export default Contact;
