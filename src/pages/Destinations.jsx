
import { useMemo, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "react-router-dom";

import {
  Search,
  MapPin,
  ArrowUpRight,
  X,
  Compass,
  Clock3,
  Camera,
  Mountain,
  Waves,
  Trees,
  Leaf,
} from "lucide-react";

import "../styles/destinations.css";

// =================================
// DESTINATION DATA
// =================================

const destinations = [
  {
    id: 1,
    anchorId: "coxsbazar",
    name: "Cox's Bazar",
    location: "Chattogram, Bangladesh",
    category: "Beach",
    duration: "2–3 Days",
    description:
      "Discover the beauty of the world's longest natural sea beach, golden sands and breathtaking sunsets.",
    image: "/images/destinations/coxsbazar.png",
    highlights: ["Long sea beach", "Sunset views", "Marine Drive"],
    bestTime: "October to March",
  },
  {
    id: 2,
    anchorId: "sajek-valley",
    name: "Sajek Valley",
    location: "Rangamati, Bangladesh",
    category: "Hills",
    duration: "2–3 Days",
    description:
      "Experience beautiful green mountains, floating clouds and peaceful hilltop views in Sajek.",
    image: "/images/destinations/sajek.png",
    highlights: ["Cloud viewpoint", "Mountain scenery", "Konglak Hill"],
    bestTime: "September to March",
  },
  {
    id: 3,
    anchorId: "sundarbans",
    name: "Sundarbans",
    location: "Khulna, Bangladesh",
    category: "Forest",
    duration: "2–3 Days",
    description:
      "Explore the world's largest mangrove forest, rich wildlife and mysterious natural waterways.",
    image: "/images/destinations/sundarban.png",
    highlights: ["Mangrove forest", "Wildlife watching", "River cruise"],
    bestTime: "November to February",
  },
  {
    id: 4,
    anchorId: "sylhet",
    name: "Sylhet",
    location: "Sylhet, Bangladesh",
    category: "Nature",
    duration: "2–4 Days",
    description:
      "Enjoy endless tea gardens, green landscapes, waterfalls and the peaceful beauty of nature.",
    image: "/images/destinations/sylhet.png",
    highlights: ["Tea gardens", "Jaflong", "Ratargul Swamp Forest"],
    bestTime: "October to April",
  },
  {
    id: 5,
    anchorId: "bandarban",
    name: "Bandarban",
    location: "Chattogram, Bangladesh",
    category: "Hills",
    duration: "3–4 Days",
    description:
      "Discover majestic hills, beautiful valleys, tribal culture and unforgettable mountain adventures.",
    image: "/images/destinations/bandarban.png",
    highlights: ["Nilgiri", "Nilachal", "Mountain viewpoints"],
    bestTime: "October to March",
  },
  {
    id: 6,
    anchorId: "saint-martins-island",
    name: "Saint Martin's Island",
    location: "Cox's Bazar, Bangladesh",
    category: "Beach",
    duration: "2 Days",
    description:
      "Relax on a tropical island surrounded by crystal-clear blue water and beautiful coral beaches.",
    image: "/images/destinations/saint-martin.png",
    highlights: ["Coral beach", "Blue ocean", "Sunrise and sunset"],
    bestTime: "November to February",
  },
];

// =================================
// CATEGORY DATA
// =================================

const categories = [
  { name: "All Places", icon: Compass },
  { name: "Beach", icon: Waves },
  { name: "Hills", icon: Mountain },
  { name: "Forest", icon: Trees },
  { name: "Nature", icon: Leaf },
];

// =================================
// DESTINATIONS COMPONENT
// =================================

function Destinations() {
  const location = useLocation();

  const [search, setSearch] = useState(() => {
    return (
      new URLSearchParams(window.location.search).get("search") || ""
    );
  });

  const [activeCategory, setActiveCategory] = useState("All Places");
  const [selectedDestination, setSelectedDestination] = useState(null);

  // =================================
  // HOME PAGE SEARCH INTEGRATION
  // =================================

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const searchValue = params.get("search") || "";

    setSearch(searchValue);
    setActiveCategory("All Places");
  }, [location.search]);

  // =================================
  // FOOTER DESTINATION NAVIGATION
  // =================================

  useEffect(() => {
    if (!location.hash) return;

    const targetId = decodeURIComponent(location.hash.slice(1));

    // Reset filters so the target card is visible
    setSearch("");
    setActiveCategory("All Places");

    let attempts = 0;
    let timer;

    const scrollToDestination = () => {
      const target = document.getElementById(targetId);

      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
        return;
      }

      attempts += 1;

      if (attempts < 20) {
        timer = setTimeout(scrollToDestination, 150);
      }
    };

    timer = setTimeout(scrollToDestination, 300);

    return () => clearTimeout(timer);
  }, [location.pathname, location.hash]);

  // =================================
  // SEARCH AND CATEGORY FILTER
  // =================================

  const filteredDestinations = useMemo(() => {
    const searchTerm = search.trim().toLowerCase();

    return destinations.filter((destination) => {
      const searchableText = [
        destination.name,
        destination.location,
        destination.category,
        destination.description,
        ...destination.highlights,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        !searchTerm || searchableText.includes(searchTerm);

      const matchesCategory =
        activeCategory === "All Places" ||
        destination.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  // =================================
  // CLEAR SEARCH
  // =================================

  const handleClearSearch = () => {
    setSearch("");

    if (location.search) {
      window.history.replaceState({}, "", location.pathname + location.hash);
    }
  };

  // =================================
  // RENDER
  // =================================

  return (
    <main className="destinations-page">

      {/* PAGE HERO */}

      <section className="destination-hero">

        <img
          className="destination-hero-background"
          src="/images/destinations/destinations-banner.png"
          alt="Beautiful Bangladesh landscape"
        />

        <div className="destination-hero-overlay"></div>

        <div className="destination-hero-content">

          <motion.div
            className="destination-eyebrow"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Compass size={16} />
            <span>DISCOVER BANGLADESH</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            Find Your Next
            <br />
            <span>Beautiful Destination.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            From peaceful green hills to endless blue beaches,
            discover the unforgettable beauty of Bangladesh.
          </motion.p>

          <motion.div
            className="destination-hero-info"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <span>
              <MapPin size={16} />
              6 Amazing Places
            </span>

            <span>
              <Camera size={16} />
              Endless Memories
            </span>
          </motion.div>

        </div>
      </section>

      {/* DESTINATION SECTION */}

      <section className="destination-section">

        <div className="destination-section-heading">
          <div>
            <span className="section-eyebrow">
              EXPLORE THE COUNTRY
            </span>

            <h2>Popular Destinations</h2>

            <p>
              Discover amazing places and plan your next adventure.
            </p>
          </div>

          <div className="destination-total">
            <strong>
              {filteredDestinations.length.toString().padStart(2, "0")}
            </strong>

            <span>Places Found</span>
          </div>
        </div>

        {/* SEARCH */}

        <div className="destination-tools">

          <div className="destination-search">
            <Search size={20} />

            <input
              type="text"
              placeholder="Search destinations..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {search && (
              <button
                type="button"
                className="clear-search"
                onClick={handleClearSearch}
                aria-label="Clear search"
              >
                <X size={17} />
              </button>
            )}
          </div>

          <span className="destination-search-hint">
            <MapPin size={15} />
            Find your favourite place
          </span>

        </div>

        {/* CATEGORY FILTER */}

        <div className="destination-categories">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <button
                type="button"
                key={category.name}
                className={
                  activeCategory === category.name
                    ? "category-btn active"
                    : "category-btn"
                }
                onClick={() => setActiveCategory(category.name)}
              >
                <Icon size={17} />
                {category.name}
              </button>
            );
          })}
        </div>

        {/* DESTINATION CARDS */}

        <motion.div layout className="destination-grid">
          <AnimatePresence mode="popLayout">
            {filteredDestinations.map((destination, index) => (
              <motion.article
                id={destination.anchorId}
                className="destination-card"
                key={destination.id}
                layout
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.04,
                }}
              >

                <div className="destination-image-wrapper">
                  <img
                    src={destination.image}
                    alt={destination.name}
                    className="destination-image"
                    loading="lazy"
                  />

                  <span className="destination-category">
                    {destination.category}
                  </span>

                  <div className="destination-image-overlay"></div>

                  <span className="destination-image-location">
                    <MapPin size={14} />
                    {destination.location}
                  </span>
                </div>

                <div className="destination-card-content">

                  <div className="destination-card-top">
                    <div>
                      <h3>{destination.name}</h3>
                      <p>{destination.description}</p>
                    </div>

                    <span className="destination-card-icon">
                      <ArrowUpRight size={19} />
                    </span>
                  </div>

                  <div className="destination-card-footer">
                    <span className="destination-duration">
                      <Clock3 size={15} />
                      {destination.duration}
                    </span>

                    <button
                      type="button"
                      className="destination-details-btn"
                      onClick={() =>
                        setSelectedDestination(destination)
                      }
                    >
                      View Details
                      <ArrowUpRight size={16} />
                    </button>
                  </div>

                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* EMPTY STATE */}

        {filteredDestinations.length === 0 && (
          <div className="destination-empty">
            <Search size={35} />

            <h3>No destinations found</h3>

            <p>
              Try another destination name or category.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearch("");
                setActiveCategory("All Places");
                window.history.replaceState({}, "", location.pathname);
              }}
            >
              Show All Destinations
            </button>
          </div>
        )}

      </section>

      {/* DETAILS MODAL */}

      <AnimatePresence>
        {selectedDestination && (
          <motion.div
            className="destination-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedDestination(null)}
          >

            <motion.div
              className="destination-modal"
              initial={{ opacity: 0, y: 35, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 25, scale: 0.96 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >

              <button
                type="button"
                className="destination-modal-close"
                onClick={() => setSelectedDestination(null)}
                aria-label="Close details"
              >
                <X size={21} />
              </button>

              <img
                src={selectedDestination.image}
                alt={selectedDestination.name}
                className="destination-modal-image"
              />

              <div className="destination-modal-content">

                <span className="modal-category">
                  {selectedDestination.category}
                </span>

                <h2>{selectedDestination.name}</h2>

                <div className="modal-location">
                  <MapPin size={16} />
                  {selectedDestination.location}
                </div>

                <p>{selectedDestination.description}</p>

                <div className="modal-info-row">

                  <div>
                    <Clock3 size={17} />

                    <span>
                      <small>Recommended Duration</small>
                      <strong>
                        {selectedDestination.duration}
                      </strong>
                    </span>
                  </div>

                  <div>
                    <Leaf size={17} />

                    <span>
                      <small>Best Time to Visit</small>
                      <strong>
                        {selectedDestination.bestTime}
                      </strong>
                    </span>
                  </div>

                </div>

                <h4>Top Highlights</h4>

                <div className="modal-highlights">
                  {selectedDestination.highlights.map((highlight) => (
                    <span key={highlight}>
                      <span className="highlight-dot"></span>
                      {highlight}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  className="modal-done-btn"
                  onClick={() => setSelectedDestination(null)}
                >
                  Explore More Places
                  <ArrowUpRight size={17} />
                </button>

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}

export default Destinations;
