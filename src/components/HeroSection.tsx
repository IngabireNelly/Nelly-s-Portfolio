import { Mail, Download, Github, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import profilePhoto from '@/assets/profile-photo.jpg';

const HeroSection = () => {
  const handleDownloadResume = () => {
    // Create a link to download the resume
    const link = document.createElement('a');
    link.href = '/Ingabire_Nelly_Resume.pdf';
    link.download = 'Ingabire_Nelly_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="home" className="min-h-screen flex">
      {/* Left Side - Light */}
      <div className="w-full lg:w-1/2 bg-hero-light dark:bg-hero-dark flex items-center justify-center px-6 lg:px-16 py-24 lg:py-0">
        <div className="max-w-lg animate-slide-in-left">
          <p className="text-muted-foreground text-lg mb-4">Hi, I am</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 text-foreground">
            Ingabire Nelly
          </h1>
          <p className="text-accent text-lg lg:text-xl mb-8">
            Software Engineering Student | Full-Stack Developer | Trainer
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
              <a href="#contact">
                <Mail className="mr-2 h-4 w-4" />
                Send an Email
              </a>
            </Button>
            <Button
              variant="outline"
              className="rounded-full px-8 py-6 border-foreground hover:bg-foreground hover:text-background transition-all"
              onClick={handleDownloadResume}
            >
              <Download className="mr-2 h-4 w-4" />
              Download Resume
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
              href="https://github.com/IngabireNelly"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full border border-border flex items-center justify-center hover:bg-foreground hover:text-background transition-all"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/ingabire-nelly-ba4b6331a/"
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
      <div className="hidden lg:flex w-1/2 bg-hero-dark dark:bg-hero-light items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-hero-dark dark:from-hero-light via-hero-dark dark:via-hero-light to-accent/10" />
        <div className="relative z-10 animate-slide-in-right">
          <div className="relative">
            <div className="w-80 h-80 rounded-full overflow-hidden border-4 border-accent/30 shadow-2xl">
              <img
                src={profilePhoto}
                alt="Ingabire Nelly"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="absolute -inset-4 rounded-full border border-accent/20 animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
