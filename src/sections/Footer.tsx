import { Heart, ArrowUp } from 'lucide-react';

const navLinks = [
  { label: 'Accueil', href: '#home' },
  { label: 'À Propos', href: '#about' },
  { label: 'Compétences', href: '#skills' },
  { label: 'Expérience', href: '#experience' },
  { label: 'Projets', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com' },
  { label: 'LinkedIn', href: 'https://linkedin.com' },
  { label: 'Twitter', href: 'https://twitter.com' },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative py-16 border-t border-border">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/5 to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <a href="#home" onClick={(e) => handleNavClick(e, '#home')} className="text-2xl font-bold text-gradient mb-4 inline-block">
              Adam Naser
            </a>
            <p className="text-muted-foreground max-w-md mb-6">
              Développeur WordPress & Automation n8n passionné par la création de solutions digitales 
              performantes et l'optimisation des processus métiers.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 text-sm text-muted-foreground bg-muted rounded-lg hover:text-foreground hover:bg-muted/80 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">
              Liens Rapides
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-muted-foreground hover:text-cyan-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">
              Contact
            </h4>
            <ul className="space-y-3 text-muted-foreground">
              <li>
                <a href="mailto:ademnasr2002@gmail.com" className="hover:text-cyan-400 transition-colors">
                  ademnasr2002@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+21629319172" className="hover:text-cyan-400 transition-colors">
                  +216 29 319 172
                </a>
              </li>
              <li>Sfax, Tunisia</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            Fait avec <Heart className="w-4 h-4 text-red-500 fill-red-500" /> par Adam Naser
          </p>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Tous droits réservés.
          </p>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 p-3 glass rounded-full text-foreground hover:text-cyan-400 hover:bg-white/10 transition-all hover:scale-110 z-40"
        aria-label="Retour en haut"
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </footer>
  );
}
