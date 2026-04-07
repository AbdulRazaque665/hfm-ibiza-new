import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturedArtists from "@/components/FeaturedArtists";
import AboutTeaser from "@/components/AboutTeaser";
import Footer from "@/components/Footer";
import RadioPlayer from "@/components/RadioPlayer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <FeaturedArtists />
      <AboutTeaser />
      <Footer />
      <RadioPlayer />
      {/* Spacer for fixed radio player */}
      <div className="h-16" />
    </div>
  );
};

export default Index;
