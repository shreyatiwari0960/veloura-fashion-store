import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import FeaturedCollections from "../components/FeaturedCollections";
import BestSellers from "../components/BestSellers";
import Footer from "../components/Footer";
import AIFeatures from "../components/AIFeatures";

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <FeaturedCollections />
      <BestSellers />
      <AIFeatures />
      <Footer />
    </>
  );
};

export default Home;