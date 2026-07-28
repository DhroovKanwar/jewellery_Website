import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import CategoryStrip from "@/components/sections/CategoryStrip";
import BestSellers from "@/components/sections/BestSellers";
import NewArrivals from "@/components/sections/NewArrivals";
import ProductGridSection from "@/components/sections/ProductGridSection";
import About from "@/components/sections/About";
import Testimonials from "@/components/sections/Testimonials";
import InstagramFeed from "@/components/sections/InstagramFeed";
import Newsletter from "@/components/sections/Newsletter";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const App = () => {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <TrustBar />
      <CategoryStrip />
      <BestSellers />
      <NewArrivals />
      <ProductGridSection />
      <About />
      <Testimonials />
      <InstagramFeed />
      <Newsletter />
      <Footer />
      <WhatsAppButton />
    </main>
  );
};

export default App;
