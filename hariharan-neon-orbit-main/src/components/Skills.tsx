import { motion } from 'framer-motion';
import { Code, Server, Database, Cloud, Brain, MessageSquare } from 'lucide-react';
import { Card } from './ui/card';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend',
      icon: Code,
      skills: ['React', 'Tailwind CSS', 'Next.js', 'Redux', 'UI/UX Design'],
      color: 'cyan',
      neonClass: 'neon-text',
      borderClass: 'neon-border',
      glowClass: 'neon-glow',
      cardClass: 'floating-text-box',
    },
    {
      title: 'Backend',
      icon: Server,
      skills: ['Node.js', 'Express.js'],
      color: 'blue',
      neonClass: 'neon-text-blue',
      borderClass: 'neon-border-blue',
      glowClass: 'neon-glow',
      cardClass: 'floating-text-box',
    },
    {
      title: 'Database',
      icon: Database,
      skills: ['MongoDB', 'PostgreSQL'],
      color: 'white',
      neonClass: 'neon-text-white',
      borderClass: 'neon-border-white',
      glowClass: 'neon-glow',
      cardClass: 'floating-text-box',
    },
    {
      title: 'Deployment',
      icon: Cloud,
      skills: ['Vercel', 'Render', 'Docker', 'Kubernetes', 'CI/CD Integration'],
      color: 'cyan',
      neonClass: 'neon-text',
      borderClass: 'neon-border',
      glowClass: 'neon-glow',
      cardClass: 'floating-text-box',
    },
    {
      title: 'AI & Data Science',
      icon: Brain,
      skills: [
        'Python',
        'Pandas, NumPy, Matplotlib',
        'Scikit-learn',
        'TensorFlow',
        'Data Cleaning, Wrangling',
        'Model Building',
      ],
      color: 'blue',
      neonClass: 'neon-text-blue',
      borderClass: 'neon-border-blue',
      glowClass: 'neon-glow',
      cardClass: 'floating-text-box',
    },
    {
      title: 'Prompt Engineering',
      icon: MessageSquare,
      skills: [
        'LLM Understanding',
        'Zero-shot Prompting',
        'Few-shot Prompting',
        'Interview Persona',
        'Chain of Thought',
        'Tree of Thought',
      ],
      color: 'white',
      neonClass: 'neon-text-white',
      borderClass: 'neon-border-white',
      glowClass: 'neon-glow',
      cardClass: 'floating-text-box',
    },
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
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section id="skills" className="min-h-screen py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold neon-text-white mb-4">My Tech Stack</h2>
          <p className="text-xl neon-text-soft">
            The technologies I use to build scalable and intelligent systems.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div key={index} variants={itemVariants}>
                <Card className={`${category.cardClass} p-6 h-full hover-lift`}>
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`p-3 rounded-lg ${category.borderClass} ${category.glowClass} hover-glow`}>
                      <Icon className={`w-8 h-8 ${category.neonClass}`} />
                    </div>
                    <h3 className={`text-2xl font-bold ${category.neonClass}`}>{category.title}</h3>
                  </div>
                  <ul className="space-y-3">
                    {category.skills.map((skill, skillIndex) => (
                      <li
                        key={skillIndex}
                        className="flex items-start gap-2 text-white hover:text-cyan-400 transition-colors duration-300"
                      >
                        <span className={`${category.neonClass} mt-1`}>▹</span>
                        <span className="hover:neon-glow transition-all duration-300">{skill}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
