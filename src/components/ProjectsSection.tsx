import { useState } from "react";
import { ExternalLink, ZoomIn, Maximize2, X } from "lucide-react";
import qrWool from "@/assets/qr-wool.jpg";
import qrMica from "@/assets/qr-mica.jpg";
import qrWood from "@/assets/qr-wood.jpg";
import qrLuxuryStand from "@/assets/qr-luxury-stand.jpg";

const projects = [
  {
    id: 2,
    title: "Crystal Mica Stand",
    category: "Digital Menu System",
    description: "Mica QR code stand with elegant LED base illumination for premium dining.",
    image: qrMica,
  },
  {
    id: 3,
    title: "Walnut Wood Display",
    category: "Digital Menu System",
    description: "Handcrafted wood QR code plate with precision laser engraving for upscale venues.",
    image: qrWood,
  },
];

const ProjectsSection = () => {
  const [activeProject, setActiveProject] = useState<number | null>(null);
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);

  const handleZoom = (imageSrc: string) => {
    setZoomedImage(imageSrc);
  };

  const handleCloseZoom = () => {
    setZoomedImage(null);
  };

  return (
    <>
      {/* Zoom Modal */}
      {zoomedImage && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm"
          onClick={handleCloseZoom}
        >
          <button 
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-background/20 backdrop-blur-md border border-primary/30 flex items-center justify-center text-white hover:bg-primary/30 transition-all hover:scale-110"
            onClick={handleCloseZoom}
          >
            <X size={24} />
          </button>
          <div className="relative max-w-4xl max-h-[85vh] mx-4">
            <img
              src={zoomedImage}
              alt="Zoomed preview"
              className="w-full h-full object-contain rounded-xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-sm text-white/70">
              Click anywhere to close
            </div>
          </div>
        </div>
      )}

      <section id="projects" className="section-padding relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px]" />

        <div className="container mx-auto relative z-10">
          {/* Section Header */}
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-4">
              Our Projects
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Featured <span className="text-gradient-gold">Work</span>
            </h2>
            <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto">
              Explore our premium QR code menu solutions crafted with exceptional materials 
              and attention to detail.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {projects.map((project) => (
              <div
                key={project.id}
                className="group relative"
                onMouseEnter={() => setActiveProject(project.id)}
                onMouseLeave={() => setActiveProject(null)}
              >
                {/* Card */}
                <div className="relative overflow-hidden rounded-xl border border-primary/15 bg-card/60 backdrop-blur-sm hover:border-primary/30 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10">
                  {/* Image Container - Smaller */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-gray-900/10 to-gray-900/5">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                    />
                    
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/30 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500" />
                    
                    {/* Animated Glow Effect */}
                    <div className="absolute inset-0 bg-gradient-radial from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                    {/* Action Buttons - Improved Styling */}
                    <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                      <button 
                        onClick={() => handleZoom(project.image)}
                        className="w-9 h-9 rounded-full bg-background/90 backdrop-blur-md border border-primary/20 flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground hover:scale-110 hover:shadow-lg hover:shadow-primary/30 transition-all duration-300 group/zoom"
                        title="Zoom image"
                      >
                        <ZoomIn size={16} className="group-hover/zoom:scale-110 transition-transform" />
                      </button>
                      {/* <button 
                        className="w-9 h-9 rounded-full bg-background/90 backdrop-blur-md border border-primary/20 flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground hover:scale-110 hover:shadow-lg hover:shadow-primary/30 transition-all duration-300 group/link"
                        title="View details"
                      >
                        <ExternalLink size={16} className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                      </button> */}
                    </div>

                    {/* Expand Indicator */}
                    <div className="absolute bottom-3 left-3 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                      <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-background/80 backdrop-blur-sm border border-primary/20">
                        <Maximize2 size={12} className="text-primary" />
                        <span className="text-xs text-muted-foreground">Hover to preview</span>
                      </div>
                    </div>
                  </div>

                  {/* Content - Smaller Padding */}
                  <div className="p-5">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-primary text-xs font-medium px-2 py-1 rounded-full border border-primary/20 bg-primary/5">
                        {project.category}
                      </span>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        <span>In Production</span>
                      </div>
                    </div>
                    <h3 className="font-display text-xl font-semibold mb-2 text-foreground group-hover:text-gradient-gold transition-all duration-300">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">
                      {project.description}
                    </p>
                    
                    {/* View More Link */}
                    <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <a 
                        href="#"
                        className="inline-flex items-center gap-1 text-xs text-primary hover:text-gold-300 transition-colors font-medium group/link"
                      >
                        <span>View case study</span>
                        <ExternalLink size={12} className="group-hover/link:translate-x-1 transition-transform" />
                      </a>
                    </div>
                  </div>

                  {/* Bottom Border Animation */}
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
                  
                  {/* Corner Accents */}
                  <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </div>
            ))}
          </div>

          {/* View All Projects CTA */}
          <div className="text-center mt-10">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 text-primary hover:text-gold-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 group font-medium"
            >
              <span>View More Projects</span>
              <ExternalLink size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default ProjectsSection;