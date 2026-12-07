
import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";

const places = [
  {
    name: "Cox's Bazar",
    location: "Chattogram",
    description: "World's Longest Sea Beach",
    image: "/images/destinations/coxsbazar.png",
  },
  {
    name: "Sajek Valley",
    location: "Rangamati",
    description: "Where Clouds Touch Hills",
    image: "/images/destinations/sajek.png",
  },
  {
    name: "Sundarbans",
    location: "Khulna",
    description: "Home of the Royal Bengal Tiger",
    image: "/images/destinations/sundarban.png",
  },
  {
    name: "Sylhet",
    location: "Sylhet",
    description: "Tea Gardens & Natural Beauty",
    image: "/images/destinations/sylhet.png",
  },
  {
    name: "Bandarban",
    location: "Chattogram",
    description: "Nature's Hidden Paradise",
    image: "/images/destinations/bandarban.png",
  },
  {
    name: "Saint Martin's Island",
    location: "Cox's Bazar",
    description: "A Little Paradise in Bangladesh",
    image: "/images/destinations/saint-martin.png",
  },
];

function FeaturedDestinations() {
  return (
    <section className="featured-section" id="destinations">
      <div className="featured-container">

        {/* Section Heading */}
        <div className="featured-heading">
          <span className="featured-subtitle">
            EXPLORE BANGLADESH
          </span>

          <h2>
            Discover <span>Amazing</span> Places
          </h2>

          <p>
            Experience the natural beauty and unforgettable
            destinations of Bangladesh.
          </p>
        </div>

        {/* Destination Cards */}
        <div className="featured-grid">
          {places.map((place) => (
            <Link
              to="/destinations"
              className="featured-card"
              key={place.name}
            >
              <img
                src={place.image}
                alt={place.name}
                loading="lazy"
              />

              <div className="featured-card-overlay">
                <span className="featured-location">
                  <MapPin size={17} />
                  {place.location}
                </span>

                <h3>{place.name}</h3>

                <p>{place.description}</p>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Button */}
        <div className="featured-bottom">
          <Link
            to="/destinations"
            className="featured-view-all"
          >
            View All Destinations
            <ArrowRight size={19} />
          </Link>
        </div>

      </div>
    </section>
  );
}

export default FeaturedDestinations;
