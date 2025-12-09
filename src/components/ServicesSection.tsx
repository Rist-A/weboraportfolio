import { QrCode, Globe, Palette, Code, Headphones, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: QrCode,
    title: "Digital Menu Systems",
    description: "QR-based smart menu solutions for restaurants, hotels, and hospitality businesses. Elegant, contactless, and always up-to-date.",
    features: ["QR Code Integration", "Real-time Updates", "Multi-language Support"],
  },
  {
    icon: Globe,
    title: "Business Website Development",
    description: "Premium, responsive websites that captivate your audience and convert visitors into loyal customers.",
    features: ["Custom Design", "SEO Optimized", "Mobile Responsive"],
  },
  {
    icon: Palette,
    title: "UI/UX Design & Prototyping",
    description: "Modern, user-centered interface designs that enhance usability and deliver seamless digital experiences.",
    features: ["Wireframes & Mockups", "Interactive Prototypes", "User-Centered Design"],
  },
  {
    icon: Code,
    title: "Custom Enterprise Software",
    description: "Tailored software solutions designed to streamline operations and accelerate business growth.",
    features: ["Scalable Architecture", "Custom Features", "Integration Ready"],
  },
  {
    icon: Headphones,
    title: "IT Support & Consultancy",
    description: "Expert technical support and strategic IT consulting to keep your business running smoothly.",
    features: ["24/7 Support", "System Maintenance", "Tech Strategy"],
  },
  {
    icon: Cpu,
    title: "Innovative Tech Solutions",
    description: "Cutting-edge technology implementations that position your business at the forefront of innovation.",
    features: ["AI Integration", "Automation", "Future-Ready"],
  },
];


const ServicesSection = () => {
  return (
    <section id="services" className="section-padding relative bg-secondary/30">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, hsl(43 74% 49% / 0.15) 1px, transparent 0)`,
          backgroundSize: "40px 40px",
        }} />
      </div>

      <div className="container mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-4">
            Our Services
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            What We <span className="text-gradient-gold">Offer</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Comprehensive digital solutions tailored to elevate your business 
            to new heights of success.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group relative"
            >
              {/* Glow Effect */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/50 to-primary/0 rounded-2xl opacity-0 group-hover:opacity-100 transition-all duration-500 blur-sm" />
              
              {/* Card */}
              <div className="relative glass-card p-8 h-full flex flex-col hover-glow">
                {/* Icon */}
                <div className="relative mb-6">
                  <div className="w-16 h-16 rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/10 to-transparent flex items-center justify-center group-hover:border-primary/50 transition-colors duration-300">
                    <service.icon className="w-8 h-8 text-primary" strokeWidth={1.5} />
                  </div>
                  {/* Decorative line */}
                  <div className="absolute top-8 left-20 w-12 h-px bg-gradient-to-r from-primary/50 to-transparent" />
                </div>

                {/* Content */}
                <h3 className="font-display text-xl font-semibold mb-3 text-foreground group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-grow">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Button variant="outline" className="w-full mt-auto" asChild>
                  <a href="#contact">Learn More</a>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
