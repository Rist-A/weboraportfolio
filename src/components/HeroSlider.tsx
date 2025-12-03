import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg1 from "@/assets/hero-bg-1.jpg";
import heroBg2 from "@/assets/hero-bg-2.jpg";
import heroBg3 from "@/assets/hero-bg-3.jpg";

const slides = [
  {
    id: 1,
    image: heroBg1,
    tagline: "Digitalizing the World",
    subtitle: "Transforming businesses with cutting-edge technology solutions that drive innovation and success in the digital era.",
  },
  {
    id: 2,
    image: heroBg2,
    tagline: "Innovation Meets Excellence",
    subtitle: "Premium digital services crafted with precision. From bespoke software to intelligent solutions that elevate your brand.",
  },
  {
    id: 3,
    image: heroBg3,
    tagline: "Global Digital Solutions",
    subtitle: "Connecting businesses worldwide through innovative technology. Your gateway to digital transformation and growth.",
  },
];

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      handleNextSlide();
    }, 6000);
    return () => clearInterval(timer);
  }, [currentSlide]);

  const handleNextSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setTimeout(() => setIsAnimating(false), 1000);
  };

  const handlePrevSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setTimeout(() => setIsAnimating(false), 1000);
  };

  return (
    <section id="home" className="relative h-screen overflow-hidden">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
            index === currentSlide
              ? "opacity-100 scale-100"
              : "opacity-0 scale-110"
          }`}
        >
          {/* Background Image with Parallax Effect */}
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-[6000ms] ease-out"
            style={{
              backgroundImage: `url(${slide.image})`,
              transform: index === currentSlide ? "scale(1.1)" : "scale(1)",
            }}
          />
          
          {/* Overlay Gradients */}
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
          
          {/* Golden Glow Effect */}
          <div className="absolute inset-0 bg-gradient-radial from-primary/5 via-transparent to-transparent opacity-50" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-3xl">
            {/* Animated Badge */}
            <div
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 backdrop-blur-sm mb-6 transition-all duration-700 ${
                isAnimating ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
              }`}
              style={{ transitionDelay: "200ms" }}
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm text-primary font-medium">Webora Technology Solution</span>
            </div>

            {/* Main Tagline */}
            <h1
              className={`font-display text-5xl md:text-7xl lg:text-8xl font-bold mb-6 transition-all duration-700 ${
                isAnimating ? "opacity-0 translate-y-8" : "opacity-100 translate-y-0"
              }`}
              style={{ transitionDelay: "400ms" }}
            >
              <span className="text-gradient-gold">{slides[currentSlide].tagline}</span>
            </h1>

            {/* Subtitle */}
            <p
              className={`text-lg md:text-xl text-muted-foreground max-w-xl mb-8 transition-all duration-700 ${
                isAnimating ? "opacity-0 translate-y-8" : "opacity-100 translate-y-0"
              }`}
              style={{ transitionDelay: "600ms" }}
            >
              {slides[currentSlide].subtitle}
            </p>

            {/* CTA Buttons */}
            <div
              className={`flex flex-wrap gap-4 transition-all duration-700 ${
                isAnimating ? "opacity-0 translate-y-8" : "opacity-100 translate-y-0"
              }`}
              style={{ transitionDelay: "800ms" }}
            >
              <Button variant="hero" size="xl" asChild>
                <a href="#contact">Start Your Project</a>
              </Button>
              <Button variant="outline" size="xl" asChild>
                <a href="#services">Explore Services</a>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <div className="absolute bottom-1/2 translate-y-1/2 left-4 md:left-8 z-20">
        <button
          onClick={handlePrevSlide}
          className="w-12 h-12 rounded-full border border-primary/30 bg-background/50 backdrop-blur-sm flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 hover:shadow-[0_0_30px_hsl(43_74%_49%/0.4)]"
          aria-label="Previous slide"
        >
          <ChevronLeft size={24} />
        </button>
      </div>
      <div className="absolute bottom-1/2 translate-y-1/2 right-4 md:right-8 z-20">
        <button
          onClick={handleNextSlide}
          className="w-12 h-12 rounded-full border border-primary/30 bg-background/50 backdrop-blur-sm flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 hover:shadow-[0_0_30px_hsl(43_74%_49%/0.4)]"
          aria-label="Next slide"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-1 rounded-full transition-all duration-500 ${
              index === currentSlide
                ? "w-12 bg-primary shadow-[0_0_20px_hsl(43_74%_49%/0.5)]"
                : "w-6 bg-muted-foreground/30 hover:bg-muted-foreground/50"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs text-muted-foreground uppercase tracking-widest">Scroll</span>
        <div className="w-6 h-10 rounded-full border-2 border-primary/30 flex justify-center pt-2">
          <div className="w-1 h-2 rounded-full bg-primary animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default HeroSlider;
