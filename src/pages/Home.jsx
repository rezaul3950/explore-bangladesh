
import Hero from "../components/home/Hero";
import FeaturedDestinations from "../components/home/FeaturedDestinations";
import TourPackagesSection from "../components/packages/TourPackagesSection";
import HomeGallery from "../components/home/HomeGallery";
import HomeContactSection from "../components/home/HomeContactSection";

function Home() {
  return (
    <main className="home-page">
      {/* Hero Section */}
      <Hero />

      {/* About Section */}
      <section id="about">
        {/* About section will be added here */}
      </section>

      {/* Featured Destinations */}
      <FeaturedDestinations />

      {/* Tour Packages */}
      <TourPackagesSection />

      {/* Home Gallery */}
      <HomeGallery />

      {/* Home Contact Section */}
      <HomeContactSection />
    </main>
  );
}

export default Home;
