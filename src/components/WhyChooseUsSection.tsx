import { Zap, Shield, Award, Lightbulb, HeadphonesIcon } from "lucide-react";

const reasons = [
  {
    icon: Zap,
    title: "Lightning Speed",
    description: "Rapid development and deployment without compromising quality. Your project delivered on time, every time.",
  },
  {
    icon: Shield,
    title: "Bank-Level Security",
    description: "Enterprise-grade security protocols protecting your data and your customers' information.",
  },
  {
    icon: Award,
    title: "Premium Quality",
    description: "Every detail crafted to perfection. We deliver nothing less than exceptional quality.",
  },
  {
    icon: Lightbulb,
    title: "Innovative Solutions",
    description: "Cutting-edge technology and creative approaches that set you apart from competitors.",
  },
  {
    icon: HeadphonesIcon,
    title: "24/7 Professional Support",
    description: "Round-the-clock dedicated support team ready to assist you whenever you need us.",
  },
];

const WhyChooseUsSection = () => {
  return (
    <section className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

      <div className="container mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-4">
            Why Choose Us
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            The Webora <span className="text-gradient-gold">Advantage</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            What sets us apart from the rest? Excellence in everything we do.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {reasons.map((reason, index) => (
            <div
              key={reason.title}
              className={`group relative ${
                index === reasons.length - 1 ? "md:col-span-2 lg:col-span-1 md:max-w-md md:mx-auto lg:max-w-none" : ""
              }`}
            >
              {/* Card */}
              <div className="relative p-8 rounded-2xl border border-primary/10 bg-card/30 backdrop-blur-sm hover:border-primary/30 transition-all duration-500 h-full">
                {/* Hover Glow */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-radial from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Icon */}
                <div className="relative mb-6">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <reason.icon className="w-7 h-7 text-primary" strokeWidth={1.5} />
                  </div>
                  {/* Number Badge */}
                  <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                </div>

                {/* Content */}
                <h3 className="font-display text-xl font-semibold mb-3 text-foreground group-hover:text-primary transition-colors duration-300">
                  {reason.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {reason.description}
                </p>

                {/* Bottom Line */}
                <div className="absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-6">
            Ready to experience the difference?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-gradient-to-r from-gold-500 to-gold-600 text-primary-foreground font-bold tracking-wide uppercase hover:from-gold-400 hover:to-gold-500 hover:shadow-[0_0_50px_hsl(43_74%_49%/0.6)] transition-all duration-500"
          >
            Get Started Today
          </a>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
