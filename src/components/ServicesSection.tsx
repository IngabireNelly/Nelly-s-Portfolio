import { Globe, Server, Palette, Users, Layers, Zap } from 'lucide-react';

const services = [
  {
    icon: Globe,
    title: 'Full-Stack Web Development',
    description:
      'End-to-end web application development from frontend to backend, ensuring seamless user experiences.',
  },
  {
    icon: Palette,
    title: 'Frontend Development',
    description:
      'Creating responsive, accessible, and performant user interfaces with modern frameworks like React.',
  },
  {
    icon: Server,
    title: 'Backend Development',
    description:
      'Building robust APIs and server-side logic with Node.js, Express, and database integrations.',
  },
  {
    icon: Users,
    title: 'Technical Mentorship',
    description:
      'Guiding aspiring developers through coding fundamentals, best practices, and career development.',
  },
  {
    icon: Layers,
    title: 'UI/UX-Aware Development',
    description:
      'Implementing designs with attention to user experience, accessibility, and visual consistency.',
  },
  {
    icon: Zap,
    title: 'Performance Optimization',
    description:
      'Analyzing and improving application speed, efficiency, and scalability for better user satisfaction.',
  },
];

const ServicesSection = () => {
  return (
    <section className="section-padding bg-background">
      <div className="section-container">
        <div className="text-center mb-16">
          <p className="text-accent font-medium mb-3">What I Offer</p>
          <h2 className="text-3xl lg:text-4xl font-bold">Services</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group p-6 bg-card rounded-2xl border border-border card-hover text-center"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-accent transition-colors">
                <service.icon className="w-7 h-7 text-accent group-hover:text-accent-foreground transition-colors" />
              </div>
              <h3 className="text-lg font-semibold mb-3">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
