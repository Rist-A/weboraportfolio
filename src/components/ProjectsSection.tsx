import { useState } from "react";
import { ExternalLink, ZoomIn } from "lucide-react";
import qrWool from "@/assets/qr-wool.jpg";
import qrMica from "@/assets/qr-mica.jpg";
import qrWood from "@/assets/qr-wood.jpg";
import qrLuxuryStand from "@/assets/qr-luxury-stand.jpg";

const projects = [
  {
    id: 1,
    title: "Premium Wool QR Menu",
    category: "Digital Menu System",
    description: "Elegant QR code menu printed on luxurious cream wool fabric for high-end restaurants.",
    image: qrWool,
  },
  {
    id: 2,
    title: "Crystal Acrylic Stand",
    category: "Digital Menu System",
    description: "Crystal-clear acrylic QR code stand with elegant LED base illumination for premium dining.",
    image: qrMica,
  },
  {
    id: 3,
    title: "Walnut Wood Display",
    category: "Digital Menu System",
    description: "Handcrafted walnut wood QR code plate with precision laser engraving for upscale venues.",
    image: qrWood,
  },
  {
    id: 4,
    title: "Golden Luxury Stand",
    category: "Digital Menu System",
    description: "Premium brushed gold metal QR stand for luxury hotels and five-star restaurants.",
    image: qrLuxuryStand,
  },
];

const ProjectsSection = () => {
  const [activeProject, setActiveProject] = useState<number | null>(null);

  return (
    <section id="projects" className="section-padding relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px]" />

      <div className="container mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-4">
            Our Projects
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Featured <span className="text-gradient-gold">Work</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore our premium QR code menu solutions crafted with exceptional materials 
            and attention to detail.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="group relative"
              onMouseEnter={() => setActiveProject(project.id)}
              onMouseLeave={() => setActiveProject(null)}
            >
              {/* Card */}
              <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-card/50 backdrop-blur-sm hover-glow">
                {/* Image Container */}
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                  
                  {/* Golden Glow on Hover */}
                  <div className="absolute inset-0 bg-gradient-radial from-primary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Quick Actions */}
                  <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                    <button className="w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm border border-primary/30 flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors">
                      <ZoomIn size={18} />
                    </button>
                    <button className="w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm border border-primary/30 flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors">
                      <ExternalLink size={18} />
                    </button>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <span className="text-primary text-sm font-medium mb-2 block">
                    {project.category}
                  </span>
                  <h3 className="font-display text-2xl font-semibold mb-3 text-foreground group-hover:text-gradient-gold transition-all duration-300">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Bottom Border Glow */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </div>
          ))}
        </div>

        {/* View All Projects CTA */}
        <div className="text-center mt-12">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-primary hover:text-gold-300 transition-colors font-medium group"
          >
            <span>View More Projects</span>
            <ExternalLink size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
