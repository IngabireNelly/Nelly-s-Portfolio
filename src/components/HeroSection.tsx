import { Mail, Download, Github, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import profilePhoto from '@/assets/profile-photo.jpg';

const HeroSection = () => {
  return (
    <section className="min-h-screen flex">
      {/* Left Side - Light */}
      <div className="w-full lg:w-1/2 bg-hero-light flex items-center justify-center px-6 lg:px-16 py-24 lg:py-0">
        <div className="max-w-lg animate-slide-in-left">
          <p className="text-muted-foreground text-lg mb-4">Hi, I am</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 text-foreground">
            Ingabire Nelly
          </h1>
          <p className="text-accent text-lg lg:text-xl mb-8">
            Software Engineering Student / Full-Stack Developer
          </p>
          <p className="text-muted-foreground text-base lg:text-lg mb-10 leading-relaxed">
            Building modern, scalable web applications and mentoring aspiring developers.
            Passionate about creating impactful software solutions.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 mb-10">
            <Button
              className="rounded-full px-8 py-6 bg-foreground text-background hover:bg-foreground/90 transition-all"
              asChild
            >
              <a href="mailto:ingabirenelly098@gmail.com">
                <Mail className="mr-2 h-4 w-4" />
                Send an Email
              </a>
            </Button>
            <Button
              variant="outline"
              className="rounded-full px-8 py-6 border-foreground hover:bg-foreground hover:text-background transition-all"
              asChild
            >
              <a href="#resume">
                <Download className="mr-2 h-4 w-4" />
                Download Resume
              </a>
            </Button>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href="mailto:ingabirenelly098@gmail.com"
              className="w-12 h-12 rounded-full border border-border flex items-center justify-center hover:bg-foreground hover:text-background transition-all"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full border border-border flex items-center justify-center hover:bg-foreground hover:text-background transition-all"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full border border-border flex items-center justify-center hover:bg-foreground hover:text-background transition-all"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
          </div>
        </div>
      </div>

      {/* Right Side - Dark with Photo */}
      <div className="hidden lg:flex w-1/2 bg-hero-dark items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-hero-dark via-hero-dark to-accent/10" />
        <div className="relative z-10 animate-slide-in-right">
          <img
            src={profilePhoto}
            alt="Ingabire Nelly"
            className="w-[400px] h-[500px] object-cover object-top"
            style={{
              maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)',
            }}
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
