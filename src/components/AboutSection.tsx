import { Target, Eye, Heart, Users } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const AboutSection = () => {
    const { t } = useLanguage();
const values = [
  {
    icon: Target,
    title: "Mission",
    description: "To empower businesses through innovative digital solutions that transform operations, enhance customer experiences, and drive sustainable growth.",
  },
  {
    icon: Eye,
    title: "Vision",
    description: "To be the global leader in digital transformation, recognized for delivering premium technology solutions that set new industry standards.",
  },
  {
    icon: Heart,
    title: "Values",
    description: "Excellence, Innovation, Integrity, and Client Success form the foundation of everything we do. We are committed to delivering unparalleled quality.",
  },
];

const team = [
  { name: "Leadership Team", role: "Visionary Founders", description: "Expert technologists with industry experience" },
  { name: "Development Team", role: "Technical Excellence", description: "Skilled professionals crafting cutting-edge solutions" },
  { name: "Design Team", role: "Creative Innovators", description: "designers creating premium experiences" },
];


  return (
    <section id="about" className="section-padding relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-[120px]" />

      <div className="container mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-4">
            About Us
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Who We <span className="text-gradient-gold">Are</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Webora Technology Solution is a premium tech company dedicated to transforming businesses 
            through innovative digital solutions that drive growth and success.
          </p>
        </div>

        {/* Mission, Vision, Values */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {values.map((item, index) => (
            <div
              key={item.title}
              className="glass-card p-8 hover-glow group"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <item.icon className="w-8 h-8 text-primary" strokeWidth={1.5} />
              </div>
              <h3 className="font-display text-2xl font-semibold mb-4 text-gradient-gold">
                {item.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Team Section */}
        <div className="relative">
          <div className="text-center mb-12">
            <h3 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Our <span className="text-gradient-gold">Team</span>
            </h3>
            <p className="text-muted-foreground max-w-xl mx-auto">
              A dedicated team of professionals committed to delivering excellence in every project.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div
                key={member.name}
                className="relative group"
              >
                {/* Card with gradient border */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/50 to-primary/0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm" />
                <div className="relative glass-card p-8 text-center hover-glow">
                  <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
                    <Users className="w-12 h-12 text-primary-foreground" strokeWidth={1.5} />
                  </div>
                  <h4 className="font-display text-xl font-semibold mb-2 text-foreground">
                    {member.name}
                  </h4>
                  <p className="text-primary font-medium mb-3">{member.role}</p>
                  <p className="text-muted-foreground text-sm">{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        {/* <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: "50+", label: "Projects Completed" },
            { value: "30+", label: "Happy Clients" },
            { value: "5+", label: "Years Experience" },
            { value: "24/7", label: "Support Available" },
          ].map((stat, index) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-4xl md:text-5xl font-bold text-gradient-gold mb-2">
                {stat.value}
              </div>
              <p className="text-muted-foreground text-sm">{stat.label}</p>
            </div>
          ))}
        </div> */}
      </div>
    </section>
  );
};

export default AboutSection;
