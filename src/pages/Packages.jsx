
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  MapPin,
  Clock3,
  Users,
  ArrowUpRight,
  CalendarDays,
  ShieldCheck,
  Headphones,
  Hotel,
  Star,
  Compass,
  CheckCircle2,
} from "lucide-react";

import "../styles/packages.css";

const packages = [
  {
    id: 1,
    name: "Cox's Bazar Escape",
    location: "Cox's Bazar, Chattogram",
    duration: "3 Days / 2 Nights",
    people: "2-4 People",
    price: "৳4,500",
    rating: "4.9",
    tag: "Popular",
    image:
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=900&q=85",
    description:
      "Enjoy the beauty of the world's longest natural sea beach.",
    features: ["Hotel Accommodation", "Breakfast Included", "Beach Tour"],
  },
  {
    id: 2,
    name: "Sajek Valley Retreat",
    location: "Sajek, Rangamati",
    duration: "2 Days / 1 Night",
    people: "2-4 People",
    price: "৳3,500",
    rating: "4.8",
    tag: "Trending",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900&q=85",
    description:
      "Experience breathtaking hills, clouds and peaceful nature.",
    features: ["Resort Stay", "Local Transport", "Sightseeing"],
  },
  {
    id: 3,
    name: "Sundarbans Adventure",
    location: "Khulna, Bangladesh",
    duration: "3 Days / 2 Nights",
    people: "4-6 People",
    price: "৳5,500",
    rating: "4.9",
    tag: "Adventure",
    image:
      "https://images.unsplash.com/photo-1511497584788-876760111969?w=900&q=85",
    description:
      "Discover the world's largest mangrove forest and its wildlife.",
    features: ["Boat Journey", "Guide Service", "Meals Included"],
  },
  {
    id: 4,
    name: "Sylhet Green Journey",
    location: "Sylhet, Bangladesh",
    duration: "2 Days / 1 Night",
    people: "2-4 People",
    price: "৳3,000",
    rating: "4.8",
    tag: "Nature",
    image:
      "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900&q=85",
    description:
      "Explore beautiful tea gardens, green landscapes and waterfalls.",
    features: ["Hotel Stay", "Transport", "Sightseeing"],
  },
  {
    id: 5,
    name: "Bandarban Hill Escape",
    location: "Bandarban, Chattogram",
    duration: "3 Days / 2 Nights",
    people: "2-4 People",
    price: "৳5,000",
    rating: "4.9",
    tag: "Adventure",
    image:
      "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=900&q=85",
    description:
      "Explore beautiful mountain views and unforgettable hill trails.",
    features: ["Resort Stay", "Local Guide", "Transport"],
  },
  {
    id: 6,
    name: "Saint Martin Blue Escape",
    location: "Saint Martin, Bangladesh",
    duration: "3 Days / 2 Nights",
    people: "2-4 People",
    price: "৳6,500",
    rating: "4.9",
    tag: "Special",
    image:
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=900&q=85",
    description:
      "Relax beside crystal-clear water and enjoy island life.",
    features: ["Hotel Accommodation", "Meals", "Island Tour"],
  },
];

const Packages = () => {
  return (
    <main className="packages-page">
      {/* HERO SECTION */}
      <section className="packages-hero">
        <div className="packages-hero-overlay"></div>

        <div className="packages-hero-content">
          <motion.span
            className="packages-eyebrow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Compass size={17} />
            EXPLORE BANGLADESH
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            Discover Your
            <br />
            <span>Perfect Tour Package.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Explore breathtaking destinations, experience local culture
            and create unforgettable memories across Bangladesh.
          </motion.p>

          <motion.a
            href="#all-packages"
            className="packages-hero-btn"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Explore Packages <ArrowUpRight size={19} />
          </motion.a>
        </div>

        <div className="packages-hero-bottom">
          <span>YOUR JOURNEY STARTS HERE</span>
          <span>DISCOVER · EXPERIENCE · ENJOY</span>
        </div>
      </section>

      {/* INTRO SECTION */}
      <section className="packages-intro">
        <div className="packages-section-heading">
          <span className="packages-small-label">TRAVEL YOUR WAY</span>
          <h2>
            Find the <span>Perfect Journey</span>
          </h2>
          <p>
            From peaceful green hills to beautiful blue beaches,
            choose a travel experience that matches your dream.
          </p>
        </div>

        <div className="packages-highlights">
          <div>
            <Compass />
            <span>Unique Destinations</span>
          </div>
          <div>
            <ShieldCheck />
            <span>Trusted Experience</span>
          </div>
          <div>
            <Headphones />
            <span>Travel Support</span>
          </div>
        </div>
      </section>

      {/* ALL PACKAGES */}
      <section className="packages-list-section" id="all-packages">
        <div className="packages-list-heading">
          <div>
            <span className="packages-small-label">HANDPICKED FOR YOU</span>
            <h2>Our Tour Packages</h2>
            <p>Choose your next adventure from our popular trips.</p>
          </div>

          <span className="packages-count">06 EXPERIENCES</span>
        </div>

        <div className="packages-grid">
          {packages.map((item, index) => (
            <motion.article
              className="package-card"
              key={item.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
            >
              <div className="package-image-wrap">
                <img src={item.image} alt={item.name} />

                <span className="package-tag">{item.tag}</span>

                <span className="package-rating">
                  <Star size={14} fill="currentColor" />
                  {item.rating}
                </span>
              </div>

              <div className="package-card-content">
                <div className="package-location">
                  <MapPin size={15} />
                  {item.location}
                </div>

                <h3>{item.name}</h3>
                <p className="package-description">{item.description}</p>

                <div className="package-meta">
                  <span>
                    <Clock3 size={16} />
                    {item.duration}
                  </span>
                  <span>
                    <Users size={16} />
                    {item.people}
                  </span>
                </div>

                <div className="package-features">
                  {item.features.map((feature) => (
                    <span key={feature}>
                      <CheckCircle2 size={14} />
                      {feature}
                    </span>
                  ))}
                </div>

                <div className="package-card-footer">
                  <div className="package-price">
                    <small>Starting from</small>
                    <strong>{item.price}</strong>
                    <small>/ person</small>
                  </div>

                  <Link
                    to="/contact"
                    className="package-book-btn"
                    aria-label={`Book ${item.name}`}
                  >
                    Book Now <ArrowUpRight size={17} />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="packages-why">
        <div className="packages-why-content">
          <span className="packages-small-label">TRAVEL WITH CONFIDENCE</span>
          <h2>
            More Than Just a Trip.
            <br />
            <span>It's an Experience.</span>
          </h2>
          <p>
            We help you discover Bangladesh with carefully planned
            journeys, memorable experiences and friendly travel support.
          </p>

          <div className="packages-why-points">
            <div>
              <ShieldCheck />
              <span>
                <strong>Reliable Travel Plans</strong>
                <small>Thoughtfully planned travel experiences.</small>
              </span>
            </div>
            <div>
              <Hotel />
              <span>
                <strong>Comfortable Stays</strong>
                <small>Enjoy a comfortable travel experience.</small>
              </span>
            </div>
            <div>
              <Headphones />
              <span>
                <strong>Friendly Support</strong>
                <small>Support throughout your journey.</small>
              </span>
            </div>
          </div>
        </div>

        <div className="packages-why-image">
          <img
            src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1000&q=85"
            alt="Beautiful nature landscape"
          />
          <div className="packages-image-caption">
            <span>EXPLORE MORE</span>
            <strong>Make Every Journey Count.</strong>
          </div>
        </div>
      </section>

      {/* BOOKING CTA */}
      <section className="packages-cta">
        <div className="packages-cta-icon">
          <CalendarDays size={30} />
        </div>
        <span>YOUR NEXT ADVENTURE IS WAITING</span>
        <h2>
          Ready to Explore <br />
          <span>Beautiful Bangladesh?</span>
        </h2>
        <p>
          Let's plan a journey filled with beautiful places,
          unforgettable moments and amazing experiences.
        </p>
        <Link to="/contact" className="packages-cta-btn">
          Plan Your Trip <ArrowUpRight size={19} />
        </Link>
      </section>
    </main>
  );
};

export default Packages;
