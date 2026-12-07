
import { useEffect, useState } from "react";
import {
  X,
  CalendarDays,
  MapPin,
  Users,
  User,
  Mail,
  Phone,
  Send,
  CheckCircle2,
} from "lucide-react";

import "../../styles/booking-modal.css";

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  destination: "",
  packageName: "",
  travelDate: "",
  adults: "2",
  children: "0",
  message: "",
};

const destinations = [
  "Cox's Bazar",
  "Sajek Valley",
  "Sundarbans",
  "Sylhet",
  "Bandarban",
  "Saint Martin's Island",
];

const packages = [
  "Cox's Bazar Escape",
  "Sajek Valley Retreat",
  "Sundarbans Adventure",
  "Sylhet Green Journey",
  "Bandarban Hill Escape",
  "Saint Martin Blue Escape",
];

function BookingModal({ isOpen, onClose }) {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const today = new Date();

  const minDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const handleClose = () => {
    setForm(initialForm);
    setSubmitted(false);
    onClose();
  };

  const travelerCount =
    Number(form.adults) + Number(form.children);

  return (
    <div
      className="booking-modal-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          handleClose();
        }
      }}
    >
      <div
        className="booking-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-modal-title"
      >
        {/* CLOSE BUTTON */}

        <button
          type="button"
          className="booking-modal-close"
          onClick={handleClose}
          aria-label="Close booking form"
        >
          <X size={22} />
        </button>

        {!submitted ? (
          <>
            {/* =================================
                BOOKING MODAL HEADER
            ================================= */}

            <div className="booking-modal-header">

              {/* EXPLORE BANGLADESH LOGO */}

              <div className="booking-modal-icon">
                <img
                  src="/images/explore-bangladesh-logo.png"
                  alt="Explore Bangladesh Logo"
                  className="booking-modal-logo"
                />
              </div>

              <span className="booking-modal-eyebrow">
                PLAN YOUR NEXT ADVENTURE
              </span>

              <h2 id="booking-modal-title">
                Book Your <span>Dream Trip</span>
              </h2>

              <p>
                Tell us about your travel plans. Let's make
                your Bangladesh journey unforgettable.
              </p>

            </div>

            {/* =================================
                BOOKING FORM
            ================================= */}

            <form
              className="booking-form"
              onSubmit={handleSubmit}
            >

              {/* PERSONAL INFORMATION */}

              <div className="booking-form-section-title">
                <User size={17} />
                <span>Personal Information</span>
              </div>

              <div className="booking-form-grid">

                {/* FULL NAME */}

                <div className="booking-field">
                  <label htmlFor="booking-name">
                    Full Name *
                  </label>

                  <div className="booking-input-wrap">
                    <User size={17} />

                    <input
                      id="booking-name"
                      type="text"
                      name="fullName"
                      placeholder="Enter your full name"
                      value={form.fullName}
                      onChange={handleChange}
                      autoComplete="name"
                      required
                    />
                  </div>
                </div>

                {/* EMAIL */}

                <div className="booking-field">
                  <label htmlFor="booking-email">
                    Email Address *
                  </label>

                  <div className="booking-input-wrap">
                    <Mail size={17} />

                    <input
                      id="booking-email"
                      type="email"
                      name="email"
                      placeholder="example@email.com"
                      value={form.email}
                      onChange={handleChange}
                      autoComplete="email"
                      required
                    />
                  </div>
                </div>

                {/* PHONE */}

                <div className="booking-field booking-full-width">
                  <label htmlFor="booking-phone">
                    Phone Number *
                  </label>

                  <div className="booking-input-wrap">
                    <Phone size={17} />

                    <input
                      id="booking-phone"
                      type="tel"
                      name="phone"
                      placeholder="+880 1XXXXXXXXX"
                      value={form.phone}
                      onChange={handleChange}
                      autoComplete="tel"
                      required
                    />
                  </div>
                </div>

              </div>

              <div className="booking-form-divider" />

              {/* TRAVEL INFORMATION */}

              <div className="booking-form-section-title">
                <MapPin size={17} />
                <span>Travel Information</span>
              </div>

              <div className="booking-form-grid">

                {/* DESTINATION */}

                <div className="booking-field">
                  <label htmlFor="booking-destination">
                    Destination *
                  </label>

                  <select
                    id="booking-destination"
                    name="destination"
                    value={form.destination}
                    onChange={handleChange}
                    required
                  >
                    <option value="">
                      Choose destination
                    </option>

                    {destinations.map((destination) => (
                      <option
                        key={destination}
                        value={destination}
                      >
                        {destination}
                      </option>
                    ))}
                  </select>
                </div>

                {/* TOUR PACKAGE */}

                <div className="booking-field">
                  <label htmlFor="booking-package">
                    Tour Package
                  </label>

                  <select
                    id="booking-package"
                    name="packageName"
                    value={form.packageName}
                    onChange={handleChange}
                  >
                    <option value="">
                      Choose a package
                    </option>

                    {packages.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                {/* TRAVEL DATE */}

                <div className="booking-field booking-full-width">
                  <label htmlFor="booking-date">
                    Travel Date *
                  </label>

                  <div className="booking-input-wrap">
                    <CalendarDays size={17} />

                    <input
                      id="booking-date"
                      type="date"
                      name="travelDate"
                      min={minDate}
                      value={form.travelDate}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                {/* ADULTS */}

                <div className="booking-field">
                  <label htmlFor="booking-adults">
                    Adults
                  </label>

                  <div className="booking-input-wrap">
                    <Users size={17} />

                    <select
                      id="booking-adults"
                      name="adults"
                      value={form.adults}
                      onChange={handleChange}
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((number) => (
                        <option key={number} value={number}>
                          {number} {number === 1 ? "Adult" : "Adults"}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* CHILDREN */}

                <div className="booking-field">
                  <label htmlFor="booking-children">
                    Children
                  </label>

                  <div className="booking-input-wrap">
                    <Users size={17} />

                    <select
                      id="booking-children"
                      name="children"
                      value={form.children}
                      onChange={handleChange}
                    >
                      {[0, 1, 2, 3, 4, 5, 6].map((number) => (
                        <option key={number} value={number}>
                          {number} {number === 1 ? "Child" : "Children"}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* SPECIAL REQUIREMENTS */}

                <div className="booking-field booking-full-width">
                  <label htmlFor="booking-message">
                    Special Requirements
                  </label>

                  <textarea
                    id="booking-message"
                    name="message"
                    rows="3"
                    placeholder="Tell us about any special requests..."
                    value={form.message}
                    onChange={handleChange}
                  />
                </div>

              </div>

              {/* =================================
                  BOOKING SUMMARY
              ================================= */}

              <div className="booking-summary">

                <div>
                  <span>Travelers</span>

                  <strong>
                    {travelerCount} People
                  </strong>
                </div>

                <div>
                  <span>Selected Destination</span>

                  <strong>
                    {form.destination || "Not selected"}
                  </strong>
                </div>

              </div>

              {/* SUBMIT BUTTON */}

              <button
                type="submit"
                className="booking-submit-btn"
              >
                <Send size={18} />
                Submit Booking Request
              </button>

              <p className="booking-form-note">
                <CheckCircle2 size={14} />

                Your details will be used to prepare your booking request.
              </p>

            </form>
          </>
        ) : (

          /* =================================
             BOOKING SUCCESS SCREEN
          ================================= */

          <div className="booking-success">

            <div className="booking-success-icon">
              <CheckCircle2 size={42} />
            </div>

            <span className="booking-modal-eyebrow">
              REQUEST DETAILS READY
            </span>

            <h2>
              Thank You, <span>{form.fullName.trim().split(/\s+/)[0]}!</span>
            </h2>

            <p>
              Your booking details have been collected in this form.
              No booking has been sent or confirmed yet.
            </p>

            <div className="booking-success-details">

              <div>
                <span>Destination</span>
                <strong>{form.destination}</strong>
              </div>

              <div>
                <span>Travel Date</span>
                <strong>{form.travelDate}</strong>
              </div>

              <div>
                <span>Tour Package</span>
                <strong>{form.packageName || "Not selected"}</strong>
              </div>

              <div>
                <span>Travelers</span>
                <strong>{travelerCount} People</strong>
              </div>

              <div>
                <span>Phone</span>
                <strong>{form.phone}</strong>
              </div>

            </div>

            <button
              type="button"
              className="booking-submit-btn"
              onClick={handleClose}
            >
              Done
              <CheckCircle2 size={18} />
            </button>

          </div>
        )}

      </div>
    </div>
  );
}

export default BookingModal;
