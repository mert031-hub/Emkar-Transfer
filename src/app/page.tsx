import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import RoutesSection from "@/components/RoutesSection";
import VehicleGallery from "@/components/VehicleGallery";
import WhyChooseUs from "@/components/WhyChooseUs";
import AboutSection from "@/components/AboutSection";
import ReviewsSection from "@/components/ReviewsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <RoutesSection />
      <VehicleGallery />
      <WhyChooseUs />
      <AboutSection />
      <ReviewsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
