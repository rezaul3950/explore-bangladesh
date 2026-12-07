
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Camera,
  MapPin,
  ArrowUpRight,
  X,
  ChevronLeft,
  ChevronRight,
  Compass,
} from "lucide-react";
import "../styles/gallery.css";

const photos = [
  {
    id: 1,
    title: "Cox's Bazar",
    location: "Chattogram",
    category: "Beaches",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Cox%27sbazar_beach.JPG?width=1600",
    layout: "wide",
  },
  {
    id: 2,
    title: "Sajek Valley Retreat",
    location: "Rangamati",
    category: "Mountains",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Sajek_Valley_00.jpg?width=1600",
    layout: "tall",
  },
  {
    id: 3,
    title: "Sundarbans Adventure",
    location: "Khulna",
    category: "Forest",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Mangrove_Forest%2C_Shyamnagar.jpg?width=1600",
    layout: "normal",
  },
  {
    id: 4,
    title: "Sylhet Green Journey",
    location: "Sylhet",
    category: "Nature",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Sylhet_Bangladesh_Tea_Garden_2022.jpg?width=1600",
    layout: "normal",
  },
  {
    id: 5,
    title: "Bandarban Hill Escape",
    location: "Bandarban",
    category: "Mountains",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/The_hills_of_Bandarban.jpg?width=1600",
    layout: "wide",
  },
  {
    id: 6,
    title: "Saint Martin Blue Escape",
    location: "Saint Martin",
    category: "Beaches",
    image: "/images/gallery/Saint Martin.png",
  },
  {
    id: 7,
    title: "Inani Beach",
    location: "Cox's Bazar",
    category: "Beaches",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Inani_Beach%2C_Coxs_Bazar%2C_Bangladesh.jpg?width=1600",
    layout: "tall",
  },
  {
    id: 8,
    title: "Inani Rocky Shore",
    location: "Cox's Bazar",
    category: "Beaches",
    image: "/images/gallery/Inani Shore Portrait.png",
    
  },
  {
    id: 9,
    title: "Inani Beach Colors",
    location: "Cox's Bazar",
    category: "Beaches",
    image: "/images/gallery/coxsbazar-local.png",
    layout: "normal",
  },
  {
    id: 10,
    title: "Saint Martin Sunset",
    location: "Saint Martin",
    category: "Beaches",
    image: "/images/gallery/Sunset View.png",
    
  },
  {
    id: 11,
    title: "Srimongol Tea Garden",
    location: "Sreemangal",
    category: "Nature",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Srimongol_Tea_Garden%2CBangladesh_%28শ্রীমঙ্গল_চা_বাগান%29.jpg?width=1600",
    layout: "tall",
  },
  {
    id: 12,
    title: "Sajek Sunrise",
    location: "Rangamati",
    category: "Mountains",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Sunrise_at_Sajek_Valley.jpg?width=1600",
    layout: "normal",
  },
  {
    id: 13,
    title: "Sajek Mountain View",
    location: "Rangamati",
    category: "Mountains",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Sunrise_Seen_from_the_Helipad_at_Sajek_Valley.jpg?width=1600",
    layout: "wide",
  },
  {
    id: 14,
    title: "Tea Garden Morning",
    location: "Sreemangal",
    category: "Nature",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Tea_gardens_in_Srimangal.jpg?width=1600",
    layout: "normal",
  },
  {
    id: 15,
    title: "Green Tea Landscape",
    location: "Sylhet",
    category: "Nature",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Tea_garden_%2C_bangladesh.jpg?width=1600",
    layout: "tall",
  },
  {
    id: 16,
    title: "Coral Island",
    location: "Saint Martin",
    category: "Beaches",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/St._Martin%27s_Coral_Island%2C_Cox%27s_Bazar%2C_Bangladesh_5.jpg?width=1600",
    layout: "normal",
  },
  {
    id: 17,
    title: "Bandarban Green Hills",
    location: "Bandarban",
    category: "Mountains",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/A_Sunny_Day_at_Meghla_Tourism_Complex%2CBandarban.png?width=1400",
    layout: "wide",
  },
  {
    id: 18,
    title: "Volagonj Sadapathor",
    location: "Sylhet",
    category: "Nature",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Volagonj_Sadapathor%2C_Sylhet%2C_Bangladesh.jpg?width=1400",
    layout: "tall",
  },
  {
    id: 19,
    title: "Volagonj River View",
    location: "Sylhet",
    category: "Nature",
    image: "/images/gallery/Volagonj River View.png",
    layout: "normal",
  },
  {
    id: 20,
    title: "Madhabkunda Waterfall",
    location: "Moulvibazar",
    category: "Nature",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Madhabkunda_Waterfall.jpg?width=1600",
    layout: "wide",
  },
];

const categories = [
  "All Places",
  "Beaches",
  "Mountains",
  "Forest",
  "Nature",
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All Places");
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const filteredPhotos = useMemo(() => {
    if (activeCategory === "All Places") return photos;
    return photos.filter((photo) => photo.category === activeCategory);
  }, [activeCategory]);

  const showNext = () => {
    if (!selectedPhoto) return;
    const index = filteredPhotos.findIndex(
      (photo) => photo.id === selectedPhoto.id
    );
    setSelectedPhoto(filteredPhotos[(index + 1) % filteredPhotos.length]);
  };

  const showPrevious = () => {
    if (!selectedPhoto) return;
    const index = filteredPhotos.findIndex(
      (photo) => photo.id === selectedPhoto.id
    );
    setSelectedPhoto(
      filteredPhotos[
        (index - 1 + filteredPhotos.length) % filteredPhotos.length
      ]
    );
  };

  return (
    <main className="gallery-page">
      <section className="gallery-hero">
        <div className="gallery-hero-overlay" />
        <motion.div
          className="gallery-hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <span className="gallery-eyebrow">
            <Camera size={15} />
            EXPLORE THE BEAUTY OF BANGLADESH
          </span>
          <h1>
            Moments of
            <br />
            <span>Beautiful Bangladesh.</span>
          </h1>
          <p>
            Every picture tells a story. Explore the colors,
            landscapes and unforgettable beauty of Bangladesh.
          </p>
          <button
            className="gallery-hero-button"
            onClick={() =>
              document.getElementById("gallery-collection")?.scrollIntoView({
                behavior: "smooth",
              })
            }
          >
            Explore Gallery <ArrowUpRight size={18} />
          </button>
        </motion.div>
        <div className="gallery-hero-bottom">
          <span>01 / 20</span>
          <span>DISCOVER · EXPERIENCE · REMEMBER</span>
        </div>
      </section>

      <section className="gallery-collection" id="gallery-collection">
        <div className="gallery-section-heading">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="gallery-small-label">
              <Compass size={15} /> A VISUAL JOURNEY
            </span>
            <h2>
              Discover the
              <br />
              <span>Unseen Beauty.</span>
            </h2>
            <p>
              From endless blue beaches to peaceful green hills,
              discover Bangladesh through beautiful moments.
            </p>
          </motion.div>
          <div className="gallery-total">
            <strong>20</strong>
            <span>Beautiful moments</span>
          </div>
        </div>

        <div className="gallery-filter-bar">
          <div className="gallery-filters">
            {categories.map((category) => (
              <button
                key={category}
                className={activeCategory === category ? "active" : ""}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
          <span className="gallery-results">
            {filteredPhotos.length} PHOTOS
          </span>
        </div>

        <motion.div layout className="gallery-grid">
          <AnimatePresence mode="popLayout">
            {filteredPhotos.map((photo, index) => (
              <motion.article
                className={`gallery-card ${photo.layout}`}
                key={photo.id}
                layout
                initial={{ opacity: 0, y: 35, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(index * 0.025, 0.18),
                }}
                onClick={() => setSelectedPhoto(photo)}
              >
                <div className="gallery-card-image">
                  <img
                    src={photo.image}
                    alt={`${photo.title}, ${photo.location}, Bangladesh`}
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                      event.currentTarget.parentElement.classList.add(
                        "image-unavailable"
                      );
                    }}
                  />
                  <div className="gallery-card-shade" />
                  <div className="gallery-card-top">
                    <span>{photo.category}</span>
                    <div className="gallery-card-arrow">
                      <ArrowUpRight size={19} />
                    </div>
                  </div>
                  <div className="gallery-card-info">
                    <span className="gallery-card-location">
                      <MapPin size={14} /> {photo.location}
                    </span>
                    <h3>{photo.title}</h3>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      <section className="gallery-bottom-banner">
        <div className="gallery-banner-content">
          <span>YOUR NEXT ADVENTURE STARTS HERE</span>
          <h2>
            Bangladesh is
            <br />
            <em>Waiting for You.</em>
          </h2>
        </div>
        <div className="gallery-banner-icon">
          <Compass size={55} strokeWidth={1.1} />
        </div>
      </section>

      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            className="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
          >
            <button
              className="lightbox-close"
              onClick={() => setSelectedPhoto(null)}
              aria-label="Close image"
            >
              <X size={25} />
            </button>
            <button
              className="lightbox-arrow lightbox-prev"
              onClick={(event) => {
                event.stopPropagation();
                showPrevious();
              }}
              aria-label="Previous image"
            >
              <ChevronLeft size={30} />
            </button>
            <motion.div
              className="lightbox-content"
              initial={{ scale: 0.92, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92 }}
              onClick={(event) => event.stopPropagation()}
            >
              <img src={selectedPhoto.image} alt={selectedPhoto.title} />
              <div className="lightbox-caption">
                <span>
                  <MapPin size={14} /> {selectedPhoto.location}
                </span>
                <h3>{selectedPhoto.title}</h3>
              </div>
            </motion.div>
            <button
              className="lightbox-arrow lightbox-next"
              onClick={(event) => {
                event.stopPropagation();
                showNext();
              }}
              aria-label="Next image"
            >
              <ChevronRight size={30} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
