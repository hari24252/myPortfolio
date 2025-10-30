import { motion } from 'framer-motion';
import { Card } from './ui/card';
import { Github, ExternalLink } from 'lucide-react';
import { Button } from './ui/button';

const Projects = () => {
  const mainProjects = [
    {
      title: 'GinLoop',
      description: 'AI-powered platform for building websites with intelligent automation and modern design patterns.',
      tech: ['React', 'Node.js', 'AI/ML', 'TailwindCSS'],
      github: '#',
      demo: '#',
    },
    {
      title: 'Open Source Skill Market',
      description: 'Innovative project for SIH Hackathon connecting skilled professionals with opportunities in an open marketplace.',
      tech: ['React', 'Express', 'MongoDB', 'Redux'],
      github: '#',
      demo: '#',
    },
    {
      title: 'Real Login Page',
      description: 'Custom authentication system with advanced security features for personal website implementation.',
      tech: ['Node.js', 'JWT', 'PostgreSQL', 'React'],
      github: '#',
      demo: '#',
    },
  ];

  const miniProjects = [
    { title: 'User Cards Generator', tech: 'React, API', github: '' },
    { title: 'QR Code Generator', tech: 'React, QR Library', github: '' },
    { title: 'Weather App', tech: 'React, Weather API', github: '' },
    { title: 'Restaurant App', tech: 'React, UI/UX', github: '' },
    { title: 'Shopping Cart App', tech: 'React, Redux', github: '' },
    { title: 'Dynamic Forms Builder', tech: 'React, Forms', github: '' },
    { title: 'Advice App', tech: 'React, API Integration', github: '' },
    { title: 'BMI Calculator', tech: 'React, Logic', github: '' },
    { title: 'Currency Converter', tech: 'React, Exchange API', github: '' },
    { title: 'Digital Clock', tech: 'React, Hooks', github: '' },
    { title: 'Password Generator', tech: 'React, Crypto', github: '' },
    { title: 'Monthly Calendar', tech: 'React, Date-fns', github: '' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section id="projects" className="min-h-screen py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold rainbow-text text-3d mb-4 neon-flicker">Innovative Projects & Experiments</h2>
          <p className="text-xl gradient-text-cyan-pink neon-glow-pink">
            Explore my collection of full-stack applications and creative experiments.
          </p>
        </motion.div>

        {/* Main Projects */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          {mainProjects.map((project, index) => {
            const neonColors = ['neon-text', 'neon-text-pink', 'neon-text-purple', 'neon-text-green', 'neon-text-orange', 'neon-text-blue'];
            const borderColors = ['neon-border', 'neon-border-pink', 'neon-border-purple', 'neon-border-green'];
            const glowColors = ['neon-glow', 'neon-glow-pink', 'neon-glow-purple', 'neon-glow-green'];
            const cardColors = ['card-glow', 'card-glow-pink', 'card-glow-purple', 'card-glow-green'];
            
            const neonClass = neonColors[index % neonColors.length];
            const borderClass = borderColors[index % borderColors.length];
            const glowClass = glowColors[index % glowColors.length];
            const cardClass = cardColors[index % cardColors.length];
            
            return (
              <motion.div key={index} variants={itemVariants}>
                <Card className={`${cardClass} bg-transparent ${borderClass} p-6 h-full flex flex-col hover:bg-transparent hover-lift`}>
                  <h3 className={`text-2xl font-bold ${neonClass} mb-3 neon-flicker`}>{project.title}</h3>
                  <p className="text-foreground mb-4 flex-grow hover:text-cyan-400 transition-colors duration-300">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className={`text-xs px-3 py-1 rounded-full ${borderClass} ${neonClass} hover:${glowClass} transition-all duration-300`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <Button
                      size="sm"
                      className={`${borderClass} bg-transparent ${neonClass} hover:bg-transparent hover:${glowClass} flex-1 hover-lift`}
                      onClick={() => window.open(project.github, '_blank')}
                    >
                      <Github className="mr-2 h-4 w-4" />
                      Code
                    </Button>
                    <Button
                      size="sm"
                      className={`bg-gradient-to-r from-cyan-500 to-pink-500 text-white hover:from-cyan-600 hover:to-pink-600 flex-1 hover-lift ${glowClass}`}
                      onClick={() => window.open(project.demo, '_blank')}
                    >
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Demo
                    </Button>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Mini Projects */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-16"
        >
          <h3 className="text-3xl font-bold gradient-text-purple-orange mb-8 text-center neon-glow-purple">Mini Projects</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {miniProjects.map((project, index) => {
              const neonColors = ['neon-text', 'neon-text-pink', 'neon-text-purple', 'neon-text-green', 'neon-text-orange', 'neon-text-blue'];
              const borderColors = ['neon-border', 'neon-border-pink', 'neon-border-purple', 'neon-border-green'];
              const glowColors = ['neon-glow', 'neon-glow-pink', 'neon-glow-purple', 'neon-glow-green'];
              
              const neonClass = neonColors[index % neonColors.length];
              const borderClass = borderColors[index % borderColors.length];
              const glowClass = glowColors[index % glowColors.length];
              
              return (
                <Card
                  key={index}
                  className={`${borderClass} ${glowClass} bg-transparent p-4 text-center hover:scale-105 transition-all duration-300 cursor-pointer hover:bg-transparent hover-lift`}
                  onClick={() => project.github && window.open(project.github, '_blank')}
                >
                  <h4 className={`text-sm font-semibold ${neonClass} mb-2 neon-flicker`}>{project.title}</h4>
                  <p className={`text-xs ${neonClass} hover:text-cyan-400 transition-colors duration-300`}>{project.tech}</p>
                  {project.github && (
                    <Github className={`w-4 h-4 mx-auto mt-2 ${neonClass} hover:${glowClass} transition-all duration-300`} />
                  )}
                </Card>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
