
import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import "../../styles/home-gallery.css";

const photos = [
  {
    title: "Sundarbans Adventure",
    location: "Khulna, Bangladesh",
    image: "/images/gallery/gallery-hero.png",
  },
  {
    title: "Cox's Bazar",
    location: "Cox's Bazar, Chattogram",
    image: "/images/gallery/coxsbazar-local.png",
  },
  {
    title: "Inani Beach Colors",
    location: "Inani Beach, Cox's Bazar",
    image: "/images/gallery/Inani%20Shore%20Portrait.png",
  },
  {
    title: "Saint Martin Blue Escape",
    location: "Saint Martin's Island, Bangladesh",
    image: "/images/gallery/Saint%20Martin.png",
  },
  {
    title: "Sunset View",
    location: "Saint Martin",
    image: "/images/gallery/Sunset%20View.png",
  },
  {
    title: "Volagonj River View",
    location: "Companiganj, Sylhet",
    image: "/images/gallery/Volagonj%20River%20View.png",
  },
];

function HomeGallery() {
  return (
    <section className="home-gallery-section" id="gallery">
      <div className="home-gallery-container">

        {/* Gallery Heading */}
        <div className="home-gallery-heading">
          <span className="home-gallery-eyebrow">
            TRAVEL MEMORIES
          </span>

          <h2>
            Moments of <span>Bangladesh</span>
          </h2>

          <p>
            Discover the beauty of Bangladesh through
            unforgettable moments.
          </p>
        </div>

        {/* Gallery Images */}
        <div className="home-gallery-grid">
          {photos.map((photo) => (
            <Link
              to="/gallery"
              className="home-gallery-card"
              key={photo.title}
            >
              <img
                src={photo.image}
                alt={photo.title}
                loading="lazy"
              />

              <div className="home-gallery-overlay">
                <h3>{photo.title}</h3>

                <div className="home-gallery-location">
                  <MapPin size={15} />
                  <span>{photo.location}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Button */}
        <div className="home-gallery-footer">
          <Link
            to="/gallery"
            className="home-gallery-button"
          >
            View All Photos <span>→</span>
          </Link>
        </div>

      </div>
    </section>
  );
}

export default HomeGallery;
