
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  MapPin,
  Clock3,
  Users,
  ArrowUpRight,
  Star,
  CheckCircle2,
} from "lucide-react";

import "../../styles/packages.css";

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
    image: "/images/packages/coxsbazar-ai.jpg",
    description: "Enjoy the beauty of the world's longest natural sea beach.",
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
    image: "/images/packages/sajek-ai.jpg",
    description: "Experience breathtaking hills, clouds and peaceful nature.",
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
    image: "/images/packages/sundarbans-ai.jpg",
    description: "Discover the world's largest mangrove forest and its wildlife.",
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
    image: "/images/packages/sylhet-ai.jpg",
    description: "Explore beautiful tea gardens, green landscapes and waterfalls.",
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
    image: "/images/packages/bandarban-ai.jpg",
    description: "Explore beautiful mountain views and unforgettable hill trails.",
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
    image: "/images/packages/saint-martin-ai.jpg",
    description: "Relax beside crystal-clear water and enjoy island life.",
    features: ["Hotel Accommodation", "Meals", "Island Tour"],
  },
];

function TourPackagesSection() {
  return (
    <section
      className="packages-list-section home-packages-section"
      id="all-packages"
    >
      <div className="packages-list-heading">
        <div>
          <span className="packages-small-label">
            HANDPICKED FOR YOU
          </span>

          <h2>Our Tour Packages</h2>

          <p>
            Choose your next adventure from our popular trips.
          </p>
        </div>

        <span className="packages-count">
          06 EXPERIENCES
        </span>
      </div>

      <div className="packages-grid">
        {packages.map((item, index) => (
          <motion.article
            className="package-card"
            key={item.id}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.5,
              delay: (index % 3) * 0.1,
            }}
          >
            <div className="package-image-wrap">
              <img src={item.image} alt={item.name} />

              <span className="package-tag">
                {item.tag}
              </span>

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

              <p className="package-description">
                {item.description}
              </p>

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

      <div className="packages-home-more">
        <Link to="/packages" className="packages-hero-btn">
          Explore All Packages
          <ArrowUpRight size={19} />
        </Link>
      </div>
    </section>
  );
}

export default TourPackagesSection;
