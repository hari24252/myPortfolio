import { Link } from 'react-scroll';
import { Github, Mail, Phone, Download, Linkedin } from 'lucide-react';
import { Button } from './ui/button';

const Footer = () => {
  const handleResumeDownload = () => {
    const link = document.createElement('a');
    link.href = '#';
    link.download = 'Hariharan_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <footer className="bg-transparent border-t neon-border py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <div>
            <h3 className="text-2xl font-bold neon-text mb-4">Hariharan</h3>
            <p className="text-foreground">
              AI Full Stack Developer building intelligent, data-driven systems.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-foreground mb-4">Quick Links</h4>
            <div className="space-y-2">
              <Link
                to="home"
                smooth={true}
                duration={500}
                className="block text-foreground hover:text-foreground/70 cursor-pointer transition-colors"
              >
                Home
              </Link>
              <Link
                to="skills"
                smooth={true}
                duration={500}
                className="block text-foreground hover:text-foreground/70 cursor-pointer transition-colors"
              >
                Skills
              </Link>
              <Link
                to="projects"
                smooth={true}
                duration={500}
                className="block text-foreground hover:text-foreground/70 cursor-pointer transition-colors"
              >
                Projects
              </Link>
              <Link
                to="about"
                smooth={true}
                duration={500}
                className="block text-foreground hover:text-foreground/70 cursor-pointer transition-colors"
              >
                About
              </Link>
              <button
                onClick={handleResumeDownload}
                className="text-foreground hover:text-foreground/70 transition-colors"
              >
                Resume
              </button>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-lg font-semibold text-foreground mb-4">Connect</h4>
            <div className="space-y-3">
              <a
                href="https://github.com/hari24252"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-foreground hover:text-foreground/70 transition-colors"
              >
                <Github className="w-5 h-5" />
                <span>GitHub</span>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-foreground hover:text-foreground/70 transition-colors"
              >
                <Linkedin className="w-5 h-5" />
                <span>LinkedIn</span>
              </a>
              <a
                href="mailto:hariharan64847@gmail.com"
                className="flex items-center gap-2 text-foreground hover:text-foreground/70 transition-colors"
              >
                <Mail className="w-5 h-5" />
                <span>Email</span>
              </a>
              <a
                href="https://wa.me/918190924252"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-foreground hover:text-foreground/70 transition-colors"
              >
                <Phone className="w-5 h-5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Resume Download Button */}
        <div className="flex justify-center mb-8">
          <Button
            onClick={handleResumeDownload}
            className="bg-foreground text-background hover:bg-foreground/90 neon-glow"
          >
            <Download className="mr-2 h-5 w-5" />
            Download Resume
          </Button>
        </div>

        {/* Copyright */}
        <div className="text-center pt-8 border-t border-border">
          <p className="text-foreground">
            © {new Date().getFullYear()} Hariharan. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
