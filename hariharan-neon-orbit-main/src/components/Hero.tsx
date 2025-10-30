import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { Button } from './ui/button';
import { Download, Code, User, Briefcase } from 'lucide-react';
import heroAvatar from '@/assets/hero-avatar.png';

const Hero = () => {
  const handleResumeDownload = () => {
    const link = document.createElement('a');
    link.href = '#';
    link.download = 'Hariharan_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16 relative overflow-hidden">
      {/* Animated background effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,255,255,0.1),transparent_50%)]"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="space-y-6"
          >
            {/* Floating Text Boxes */}
            <div className=" p-6 rounded-lg slide-in-left">
              <h1 className="text-4xl xs:text-5xl sm:text-6xl md:text-7xl font-bold neon-text-white">
                Hariharan
              </h1>
            </div>
            
            <div className=" p-4 rounded-lg slide-in-left" style={{ animationDelay: '0.2s' }}>
              <h2 className="text-lg xs:text-xl sm:text-2xl md:text-3xl font-semibold neon-text-blue">
                Computer Science and Business Systems Student
              </h2>
            </div>
            
            <div className=" p-3 rounded-lg slide-in-left" style={{ animationDelay: '0.4s' }}>
              <h3 className="text-base xs:text-lg sm:text-xl md:text-2xl neon-text-soft">
                AI Full Stack Developer
              </h3>
            </div>
            
            <div className=" p-4 rounded-lg slide-in-left" style={{ animationDelay: '0.6s' }}>
              <p className="text-sm xs:text-base sm:text-lg text-white leading-relaxed">
                I design and build intelligent, data-driven web systems that blend AI innovation 
                with clean, scalable engineering.
              </p>
            </div>
            
            <div className=" p-4 rounded-lg slide-in-left" style={{ animationDelay: '0.8s' }}>
              <blockquote className="text-sm xs:text-base sm:text-lg italic neon-text-soft border-l-4 border-blue-400 pl-4">
                "Difficults done immediately, impossible takes time."
              </blockquote>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col xs:flex-row flex-wrap gap-3 xs:gap-4 pt-4 slide-in-left" style={{ animationDelay: '1s' }}>
              <Link to="skills" smooth={true} duration={500}>
                <Button className="neon-border-blue bg-transparent text-white hover:bg-blue-500/20 hover:text-white group floating-text-box">
                  <Code className="mr-2 h-5 w-5" />
                  Skills
                </Button>
              </Link>
              <Link to="about" smooth={true} duration={500}>
                <Button className="neon-border-cyan bg-transparent text-white hover:bg-cyan-500/20 hover:text-white group floating-text-box">
                  <User className="mr-2 h-5 w-5" />
                  About Me
                </Button>
              </Link>
              <Link to="projects" smooth={true} duration={500}>
                <Button className="neon-border-white bg-transparent text-white hover:bg-white/20 hover:text-white group floating-text-box">
                  <Briefcase className="mr-2 h-5 w-5" />
                  Projects
                </Button>
              </Link>
              <Button
                onClick={handleResumeDownload}
                className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white hover:from-blue-700 hover:to-cyan-700 floating-text-box"
              >
                <Download className="mr-2 h-5 w-5" />
                Download Resume
              </Button>
            </div>
          </motion.div>

          {/* Right Content - Avatar */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="flex justify-center"
          >
            <div className="relative floating-text-box p-4 rounded-lg slide-in-right">
              <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
              <img
                src={heroAvatar}
                alt="Hariharan - AI Full Stack Developer"
                className="relative rounded-full w-64 h-64 xs:w-72 xs:h-72 sm:w-80 sm:h-80 object-cover neon-border-blue float-gentle"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
