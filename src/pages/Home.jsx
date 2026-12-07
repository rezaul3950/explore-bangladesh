
import Hero from "../components/home/Hero";
import FeaturedDestinations from "../components/home/FeaturedDestinations";
import TourPackagesSection from "../components/packages/TourPackagesSection";
import HomeGallery from "../components/home/HomeGallery";

function Home() {
  return (
    <main>
      <Hero />

      <section id="about">
        {/* About section will be added here */}
      </section>

      <FeaturedDestinations />

      <TourPackagesSection />

      <HomeGallery />
    </main>
  );
}

export default Home;
