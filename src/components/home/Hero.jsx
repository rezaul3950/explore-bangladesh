
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  MapPin,
  ArrowRight,
  Compass,
} from "lucide-react";
import {
  motion,
  useMotionValue,
  useTransform,
  animate,
} from "framer-motion";

// Animated Counter
function Counter({ value, suffix = "" }) {
  const count = useMotionValue(0);

  const rounded = useTransform(
    count,
    (latest) => `${Math.round(latest)}${suffix}`
  );

  useEffect(() => {
    const controls = animate(count, value, {
      duration: 2,
      ease: "easeOut",
    });

    return () => controls.stop();
  }, [count, value]);

  return <motion.strong>{rounded}</motion.strong>;
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function Hero() {
  const [destination, setDestination] = useState("");
  const navigate = useNavigate();

  // Working Destination Search
  const handleSearch = (e) => {
    e.preventDefault();

    const searchValue = destination.trim();

    if (!searchValue) {
      return;
    }

    navigate(
      `/destinations?search=${encodeURIComponent(searchValue)}`
    );
  };

  return (
    <section className="hero">
      <div className="hero-overlay"></div>

      {/* Hero Text Animation */}
      <motion.div
        className="hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div
          className="hero-badge"
          variants={itemVariants}
        >
          <Compass size={16} />
          <span>Discover the Beauty of Bangladesh</span>
        </motion.div>

        <motion.h1
          className="hero-title"
          variants={itemVariants}
        >
          Explore the Beauty
          <br />
          of <span>Bangladesh</span>
          <span className="title-dot">.</span>
        </motion.h1>

        <motion.p variants={itemVariants}>
          From breathtaking hills to endless beaches, discover
          the hidden treasures and unforgettable experiences
          of our beautiful Bangladesh.
        </motion.p>

        <motion.div
          className="hero-buttons"
          variants={itemVariants}
        >
          <motion.div
            whileHover={{ y: -5, scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            <Link
              to="/destinations"
              className="hero-primary-btn"
            >
              Explore Destinations
              <ArrowRight size={18} />
            </Link>
          </motion.div>

          <motion.div
            whileHover={{ y: -5, scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            <a
              href="#about"
              className="hero-secondary-btn"
            >
              Discover More
            </a>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Animated Search Bar */}
      <motion.div
        className="hero-search-wrapper"
        initial={{ opacity: 0, y: 45 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.9,
          delay: 0.9,
          ease: "easeOut",
        }}
      >
        <form className="hero-search" onSubmit={handleSearch}>
          <div className="search-info">
            <MapPin size={23} />

            <div>
              <label>Where to go?</label>

              <input
                type="text"
                placeholder="Search your destination..."
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
              />
            </div>
          </div>

          <button type="submit" className="search-btn">
            <Search size={19} />
            Search
          </button>
        </form>
      </motion.div>

      {/* Animated Statistics */}
      <motion.div
        className="hero-stats"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <motion.div variants={itemVariants}>
          <Counter value={64} suffix="+" />
          <span>Districts to Explore</span>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Counter value={6} />
          <span>Featured Destinations</span>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Counter value={1} />
          <span>Beautiful Bangladesh</span>
        </motion.div>
      </motion.div>

      {/* Decorative Scroll Indicator */}
      <motion.div
        className="hero-scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <span></span>
        <small>Scroll to Explore</small>
      </motion.div>
    </section>
  );
}

export default Hero;
