const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 bg-hero-dark border-t border-primary-foreground/10">
      <div className="section-container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-primary-foreground/60 text-sm">
            © {currentYear} Ingabire Nelly. All rights reserved.
          </p>
          <p className="text-primary-foreground/40 text-sm">
            Built with passion in Kigali, Rwanda
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
