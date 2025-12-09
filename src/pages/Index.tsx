import { Helmet } from "react-helmet-async";
import ParticleBackground from "@/components/ParticleBackground";
import Navbar from "@/components/Navbar";
import HeroSlider from "@/components/HeroSlider";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import ProjectsSection from "@/components/ProjectsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Webora Technology Solution | Digitalizing the World</title>
        <meta
          name="description"
          content="Webora Technology Solution - Premium digital services including QR-based menu systems, business websites, branding, custom software, and IT consultancy. Transform your business today."
        />
        <meta
          name="keywords"
          content="digital menu, QR code menu, web development, branding, software development, IT consultancy, Ethiopia tech company"
        />
        <link rel="canonical" href="https://webora.tech" />
      </Helmet>

      <div className="relative min-h-screen bg-background overflow-x-hidden">
        {/* Animated Particle Background */}
        <ParticleBackground />

        {/* Navigation */}
        <Navbar />

        {/* Main Content */}
        <main>
          <HeroSlider />
          <AboutSection />
          <ServicesSection />
          <ProjectsSection />
          {/* <TestimonialsSection /> */}
          <WhyChooseUsSection />
          <ContactSection />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </>
  );
};

export default Index;
