import { useState } from 'react';
import { Link } from 'react-scroll';
import { Menu, X, Download } from 'lucide-react';
import { Button } from './ui/button';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { to: 'home', label: 'Home' },
    { to: 'skills', label: 'Skills' },
    { to: 'projects', label: 'Projects' },
    { to: 'about', label: 'About' },
    { to: 'contact', label: 'Contact' },
  ];

  const handleResumeDownload = () => {
    // Create a dummy resume download - replace with actual resume link
    const link = document.createElement('a');
    link.href = '#'; // Replace with actual resume file path
    link.download = 'Hariharan_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b neon-border pulse-glow">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="home"
            smooth={true}
            duration={500}
            className="text-2xl font-bold neon-text-white cursor-pointer hover-lift"
          >
            Portfolio
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link, index) => {
              const neonColors = ['neon-text', 'neon-text-blue', 'neon-text-white', 'neon-text-soft'];
              const neonClass = neonColors[index % neonColors.length];
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  smooth={true}
                  duration={500}
                  className={`${neonClass} cursor-pointer transition-all duration-300 hover:neon-glow hover-lift`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Button
              onClick={handleResumeDownload}
              className="neon-border-blue bg-transparent neon-text-blue hover:bg-transparent hover:neon-glow hover-lift"
            >
              <Download className="mr-2 h-4 w-4" />
              Resume
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden neon-text-blue hover:neon-glow transition-all duration-300"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-4 animate-slide-in-right">
            {navLinks.map((link, index) => {
              const neonColors = ['neon-text', 'neon-text-blue', 'neon-text-white', 'neon-text-soft'];
              const neonClass = neonColors[index % neonColors.length];
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  smooth={true}
                  duration={500}
                  className={`block ${neonClass} cursor-pointer transition-all duration-300 py-2 hover:neon-glow hover-lift`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              );
            })}
            <Button
              onClick={handleResumeDownload}
              className="w-full neon-border-blue bg-transparent neon-text-blue hover:bg-transparent hover:neon-glow hover-lift"
            >
              <Download className="mr-2 h-4 w-4" />
              Resume
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
