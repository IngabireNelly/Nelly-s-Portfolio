import { GraduationCap, Code2, Users } from 'lucide-react';

const AboutSection = () => {
  const highlights = [
    {
      icon: GraduationCap,
      title: 'Education',
      description: 'Software Engineering at AUCA, graduating 2026',
    },
    {
      icon: Code2,
      title: 'Full-Stack',
      description: 'React, Node.js, TypeScript, PostgreSQL',
    },
    {
      icon: Users,
      title: 'Mentoring',
      description: 'Trained junior developers at TheGym Rwanda',
    },
  ];

  return (
    <section id="about" className="section-padding bg-background">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Content */}
          <div className="animate-slide-up">
            <p className="text-accent font-medium mb-3">About Me</p>
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Passionate Software Engineer
              <br />
              <span className="text-muted-foreground">Based in Kigali, Rwanda</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              I am a Software Engineering student at the Adventist University of Central Africa (AUCA), 
              expected to graduate in 2026. I am passionate about building efficient, user-centered 
              software solutions and have hands-on experience in full-stack web development, cloud 
              technologies, and mentoring junior developers.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Through academic training, industry-aligned programs, and teaching roles, I have 
              developed strong technical, analytical, and collaboration skills that enable me to 
              deliver impactful solutions.
            </p>
          </div>

          {/* Right - Highlight Cards */}
          <div className="grid gap-6">
            {highlights.map((item, index) => (
              <div
                key={item.title}
                className="flex items-start gap-5 p-6 rounded-2xl bg-card border border-border card-hover"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                  <item.icon className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
