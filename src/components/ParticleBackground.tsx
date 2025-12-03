import { useEffect, useRef } from "react";

const ParticleBackground = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const createParticle = () => {
      const particle = document.createElement("div");
      const size = Math.random() * 4 + 1;
      const startX = Math.random() * 100;
      const duration = Math.random() * 20 + 15;
      const delay = Math.random() * 10;

      particle.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: radial-gradient(circle, hsl(43 74% 49% / 0.8), transparent);
        border-radius: 50%;
        left: ${startX}%;
        bottom: -10px;
        pointer-events: none;
        animation: particle ${duration}s linear ${delay}s infinite;
        box-shadow: 0 0 ${size * 2}px hsl(43 74% 49% / 0.5);
      `;

      container.appendChild(particle);

      setTimeout(() => {
        if (particle.parentNode === container) {
          container.removeChild(particle);
        }
      }, (duration + delay) * 1000);
    };

    // Create initial particles
    for (let i = 0; i < 30; i++) {
      setTimeout(createParticle, i * 200);
    }

    // Continue creating particles
    const interval = setInterval(createParticle, 1000);

    return () => {
      clearInterval(interval);
      while (container.firstChild) {
        container.removeChild(container.firstChild);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
      aria-hidden="true"
    />
  );
};

export default ParticleBackground;
