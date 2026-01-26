import { ExternalLink, Github, Folder } from 'lucide-react';
import { Button } from '@/components/ui/button';

const projects = [
  {
    title: 'E-Commerce Platform',
    description:
      'A full-stack e-commerce application with user authentication, product management, shopping cart, and payment integration.',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
    github: '#',
    live: '#',
  },
  {
    title: 'Task Management App',
    description:
      'A collaborative task management tool with real-time updates, team features, and progress tracking.',
    technologies: ['Next.js', 'TypeScript', 'Redux', 'Tailwind CSS'],
    github: '#',
    live: '#',
  },
  {
    title: 'Learning Management System',
    description:
      'An educational platform for course creation, student enrollment, and progress monitoring.',
    technologies: ['React', 'Express', 'MongoDB', 'JWT'],
    github: '#',
    live: '#',
  },
  {
    title: 'Portfolio Website',
    description:
      'A modern, responsive portfolio website showcasing projects and skills with smooth animations.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    github: '#',
    live: '#',
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="section-padding bg-secondary/50">
      <div className="section-container">
        <div className="text-center mb-16">
          <p className="text-accent font-medium mb-3">My Work</p>
          <h2 className="text-3xl lg:text-4xl font-bold">Featured Projects</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="group bg-card p-6 rounded-2xl border border-border card-hover"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                  <Folder className="w-6 h-6 text-accent" />
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href={project.github}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    aria-label="View on GitHub"
                  >
                    <Github size={20} />
                  </a>
                  <a
                    href={project.live}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    aria-label="View live site"
                  >
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>

              <h3 className="text-xl font-semibold mb-3 group-hover:text-accent transition-colors">
                {project.title}
              </h3>
              <p className="text-muted-foreground mb-5 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs px-3 py-1 bg-secondary rounded-full font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button
            variant="outline"
            className="rounded-full px-8 border-foreground hover:bg-foreground hover:text-background transition-all"
            asChild
          >
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">
              <Github className="mr-2 h-4 w-4" />
              View All on GitHub
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
