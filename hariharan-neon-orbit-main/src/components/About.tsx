import { motion } from 'framer-motion';
import { Card } from './ui/card';
import { Phone, Mail, Github, MapPin, GraduationCap, Building } from 'lucide-react';
import { Button } from './ui/button';

const About = () => {
  return (
    <section id="about" className="min-h-screen py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/5 to-transparent"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <blockquote className="text-2xl italic gradient-text-green-blue border-l-4 border-cyan-400 pl-4 neon-glow-green mb-8">
            "Difficults done immediately, impossible takes time."
          </blockquote>
          <h2 className="text-5xl font-bold rainbow-text text-3d mb-4 neon-flicker">About Me</h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <Card className="card-glow-pink bg-transparent neon-border-pink p-6 hover:bg-transparent hover-lift">
              <h3 className="text-3xl font-bold neon-text-pink mb-6 neon-flicker">Hariharan</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3 hover:text-cyan-400 transition-colors duration-300">
                  <Building className="w-5 h-5 neon-text-pink" />
                  <span className="text-foreground hover:neon-glow-pink transition-all duration-300">Sethu Institute of Technology</span>
                </div>
                <div className="flex items-center gap-3 hover:text-cyan-400 transition-colors duration-300">
                  <GraduationCap className="w-5 h-5 neon-text-pink" />
                  <span className="text-foreground hover:neon-glow-pink transition-all duration-300">CSBS (Computer Science and Business Systems)</span>
                </div>
                <div className="flex items-center gap-3 hover:text-cyan-400 transition-colors duration-300">
                  <GraduationCap className="w-5 h-5 neon-text-pink" />
                  <span className="text-foreground hover:neon-glow-pink transition-all duration-300">3rd Year</span>
                </div>
                <div className="flex items-center gap-3 hover:text-cyan-400 transition-colors duration-300">
                  <MapPin className="w-5 h-5 neon-text-pink" />
                  <span className="text-foreground hover:neon-glow-pink transition-all duration-300">Chennai, India</span>
                </div>
              </div>
            </Card>

            <Card className="card-glow-purple bg-transparent neon-border-purple p-6 hover:bg-transparent hover-lift" id="contact">
              <h3 className="text-2xl font-bold neon-text-purple mb-6 neon-flicker">Get In Touch</h3>
              <div className="space-y-4">
                <a
                  href="tel:+918190924252"
                  className="flex items-center gap-3 text-foreground hover:text-cyan-400 transition-colors duration-300"
                >
                  <Phone className="w-5 h-5 neon-text-purple" />
                  <span className="hover:neon-glow-purple transition-all duration-300">+91 8190924252</span>
                </a>
                <a
                  href="mailto:hariharan64847@gmail.com"
                  className="flex items-center gap-3 text-foreground hover:text-cyan-400 transition-colors duration-300"
                >
                  <Mail className="w-5 h-5 neon-text-purple" />
                  <span className="hover:neon-glow-purple transition-all duration-300">hariharan64847@gmail.com</span>
                </a>
                <a
                  href="https://github.com/hari24252"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-foreground hover:text-cyan-400 transition-colors duration-300"
                >
                  <Github className="w-5 h-5 neon-text-purple" />
                  <span className="hover:neon-glow-purple transition-all duration-300">github.com/hari24252</span>
                </a>
              </div>
            </Card>
          </motion.div>

          {/* Right Column - Description */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Card className="card-glow-green bg-transparent neon-border-green p-8 hover:bg-transparent hover-lift">
              <h3 className="text-2xl font-bold neon-text-green mb-6 neon-flicker">Who I Am</h3>
              <div className="space-y-4 text-foreground leading-relaxed">
                <p className="hover:text-cyan-400 transition-colors duration-300">
                  I'm an <span className="font-semibold neon-text-pink">AI Full Stack Developer</span> passionate 
                  about creating future-ready intelligent systems. I combine creativity, logic, and scalable 
                  technology to deliver results.
                </p>
                <p className="hover:text-cyan-400 transition-colors duration-300">
                  I'm deeply committed to <span className="font-semibold neon-text-purple">continuous learning and innovation</span>, 
                  and I aim to build solutions that bring real-world impact. My approach blends technical expertise with 
                  business understanding, thanks to my CSBS background.
                </p>
                <p className="hover:text-cyan-400 transition-colors duration-300">
                  Currently, I'm exploring <span className="font-semibold neon-text-orange">AI automation, web intelligence, 
                  and deep model integrations</span>. I believe in the power of technology to solve complex problems and 
                  create meaningful experiences.
                </p>
                <p className="hover:text-cyan-400 transition-colors duration-300">
                  My goal is to contribute to projects that push the boundaries of what's possible with AI and web 
                  technologies, while maintaining clean, maintainable, and scalable code.
                </p>
              </div>
              
              <div className="mt-8 flex flex-wrap gap-4">
                <Button className="bg-gradient-to-r from-cyan-500 to-pink-500 text-white hover:from-cyan-600 hover:to-pink-600 neon-glow hover-lift">
                  <Mail className="mr-2 h-4 w-4" />
                  Email Me
                </Button>
                <Button className="neon-border-green bg-transparent neon-text-green hover:bg-transparent hover:neon-glow-green hover-lift">
                  <Github className="mr-2 h-4 w-4" />
                  View GitHub
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
