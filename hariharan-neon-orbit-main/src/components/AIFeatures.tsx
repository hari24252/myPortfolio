import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, MessageCircle, Sparkles, Zap, Code, Lightbulb } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Textarea } from './ui/textarea';

// AI Chat Assistant Component
export const AIChatAssistant: React.FC<{
  position?: 'bottom-right' | 'bottom-left';
}> = ({ position = 'bottom-right' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{ text: string; isUser: boolean }>>([
    { text: "Hi! I'm your AI assistant. Ask me about Hari's skills, projects, or experience!", isUser: false }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Simulated AI responses based on keywords
  const getAIResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();
    
    if (message.includes('skill') || message.includes('tech')) {
      return "Hari specializes in React, Node.js, AI/ML, and full-stack development. He's proficient in modern web technologies and has experience with Python for data science.";
    } else if (message.includes('project') || message.includes('work')) {
      return "Some of Hari's notable projects include GinLoop (AI-powered platform), Open Source Skill Market, and various React applications. Check the Projects section for details!";
    } else if (message.includes('experience') || message.includes('background')) {
      return "Hari is a 3rd year CSBS student at Sethu Institute of Technology with hands-on experience in AI development and full-stack projects. He's passionate about building intelligent systems.";
    } else if (message.includes('contact') || message.includes('email') || message.includes('hire')) {
      return "You can reach Hari via email at hariharan64847@gmail.com or through his GitHub and LinkedIn profiles. He's open to collaboration and opportunities!";
    } else if (message.includes('ai') || message.includes('machine learning')) {
      return "Hari works with AI technologies including Python, TensorFlow, scikit-learn, and prompt engineering. He's particularly interested in AI automation and intelligent web systems.";
    } else {
      const responses = [
        "That's interesting! Could you tell me more about what you'd like to know?",
        "I'd love to help! Feel free to ask about Hari's technical skills, projects, or experience.",
        "Great question! Hari is passionate about AI and full-stack development. What specific area interests you?",
        "I'm here to help you learn more about Hari's portfolio. What would you like to know?"
      ];
      return responses[Math.floor(Math.random() * responses.length)];
    }
  };

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { text: userMessage, isUser: true }]);
    setIsTyping(true);

    // Simulate AI thinking time
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000));
    
    const aiResponse = getAIResponse(userMessage);
    setMessages(prev => [...prev, { text: aiResponse, isUser: false }]);
    setIsTyping(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const positionClasses = {
    'bottom-right': 'bottom-6 right-6',
    'bottom-left': 'bottom-6 left-6',
  };

  return (
    <div className={`fixed z-50 ${positionClasses[position]}`}>
      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="mb-4 w-80 h-96 bg-background/95 backdrop-blur-md rounded-xl shadow-2xl border neon-border-blue flex flex-col"
          >
            {/* Header */}
            <div className="p-4 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                <span className="font-semibold neon-text-blue">AI Assistant</span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
                className="h-8 w-8 p-0 hover:bg-red-500/20"
              >
                ×
              </Button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl p-3 ${
                      message.isUser
                        ? 'bg-blue-500 text-white rounded-br-none'
                        : 'bg-muted neon-text-soft rounded-bl-none'
                    }`}
                  >
                    {message.text}
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="bg-muted rounded-2xl rounded-bl-none p-3">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-border">
              <div className="flex gap-2">
                <Textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask about skills, projects..."
                  className="resize-none h-12 bg-muted/50 border-border"
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={!input.trim() || isTyping}
                  className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600"
                >
                  <Zap className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full shadow-2xl flex items-center justify-center text-white relative group"
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
        animate={{
          y: [0, -5, 0],
        }}
        transition={{
          y: {
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          },
        }}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ opacity: 0, rotate: -180 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 180 }}
            >
              ×
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
            >
              <Brain className="h-6 w-6" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Pulsing ring effect */}
        <motion.div
          className="absolute inset-0 border-2 border-cyan-400 rounded-full"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 0, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
        />
      </motion.button>
    </div>
  );
};

// Dynamic Skill Progress with AI Analysis
export const AISkillAnalyzer: React.FC = () => {
  const [analyzedSkills, setAnalyzedSkills] = useState(false);

  const skills = [
    { name: 'React/Next.js', level: 85, trend: 'up' },
    { name: 'Node.js/Express', level: 80, trend: 'up' },
    { name: 'AI/ML Python', level: 75, trend: 'up' },
    { name: 'TypeScript', level: 80, trend: 'up' },
    { name: 'Database Design', level: 70, trend: 'stable' },
    { name: 'Cloud Deployment', level: 65, trend: 'up' },
  ];

  useEffect(() => {
    const timer = setTimeout(() => setAnalyzedSkills(true), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Card className="p-6 neon-border-blue bg-background/50 backdrop-blur-sm">
      <div className="flex items-center gap-3 mb-6">
        <Sparkles className="h-6 w-6 neon-text-cyan" />
        <h3 className="text-xl font-bold neon-text">AI Skill Analysis</h3>
      </div>
      
      <div className="space-y-4">
        {skills.map((skill, index) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="space-y-2"
          >
            <div className="flex justify-between items-center">
              <span className="neon-text-soft text-sm">{skill.name}</span>
              <div className="flex items-center gap-2">
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: index * 0.1 + 0.5 }}
                  className="text-xs neon-text-blue"
                >
                  {analyzedSkills ? `${skill.level}%` : '...'}
                </motion.span>
                <motion.div
                  animate={{ 
                    scale: skill.trend === 'up' ? [1, 1.2, 1] : 1,
                    color: skill.trend === 'up' ? '#00ff00' : '#ffff00'
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {skill.trend === 'up' ? '↗' : '→'}
                </motion.div>
              </div>
            </div>
            
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: analyzedSkills ? `${skill.level}%` : '0%' }}
                transition={{ 
                  duration: 1.5, 
                  delay: index * 0.1 + 0.3,
                  ease: "easeOut"
                }}
                className={`h-full rounded-full ${
                  skill.level >= 80 
                    ? 'bg-gradient-to-r from-green-400 to-cyan-400' 
                    : skill.level >= 70
                    ? 'bg-gradient-to-r from-cyan-400 to-blue-400'
                    : 'bg-gradient-to-r from-blue-400 to-purple-400'
                }`}
              />
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="mt-6 p-3 bg-muted/30 rounded-lg border neon-border-soft"
      >
        <div className="flex items-center gap-2 text-sm neon-text-blue">
          <Lightbulb className="h-4 w-4" />
          <span>AI Insight: Strong full-stack foundation with growing AI expertise</span>
        </div>
      </motion.div>
    </Card>
  );
};

// Smart Project Recommendations
export const AIProjectRecommender: React.FC<{
  currentSkills: string[];
}> = ({ currentSkills }) => {
  const [recommendations, setRecommendations] = useState<Array<{
    project: string;
    match: number;
    reason: string;
    tech: string[];
  }>>([]);

  const projects = [
    {
      name: 'Advanced AI Chatbot',
      required: ['Python', 'AI/ML', 'API Integration'],
      reason: 'Leverage your AI skills to build intelligent conversations',
      tech: ['Python', 'FastAPI', 'React', 'WebSockets']
    },
    {
      name: 'Real-time Data Dashboard',
      required: ['React', 'Node.js', 'Database Design'],
      reason: 'Showcase your full-stack capabilities with live data',
      tech: ['React', 'Node.js', 'WebSockets', 'Chart.js']
    },
    {
      name: 'ML Model Deployment Platform',
      required: ['AI/ML', 'Cloud Deployment', 'Python'],
      reason: 'Bridge AI development with production deployment',
      tech: ['Python', 'Docker', 'AWS', 'FastAPI']
    }
  ];

  useEffect(() => {
    // Simulate AI analysis
    const analyzeProjects = () => {
      const scoredProjects = projects.map(project => {
        const matchedSkills = project.required.filter(skill =>
          currentSkills.some(userSkill => 
            userSkill.toLowerCase().includes(skill.toLowerCase())
          )
        );
        const match = (matchedSkills.length / project.required.length) * 100;
        
        return {
          project: project.name,
          match: Math.round(match),
          reason: project.reason,
          tech: project.tech
        };
      });

      setRecommendations(scoredProjects.sort((a, b) => b.match - a.match));
    };

    const timer = setTimeout(analyzeProjects, 1000);
    return () => clearTimeout(timer);
  }, [currentSkills]);

  return (
    <Card className="p-6 neon-border-purple bg-background/50 backdrop-blur-sm">
      <div className="flex items-center gap-3 mb-6">
        <Code className="h-6 w-6 neon-text-purple" />
        <h3 className="text-xl font-bold neon-text">AI Project Recommendations</h3>
      </div>

      <div className="space-y-4">
        {recommendations.map((rec, index) => (
          <motion.div
            key={rec.project}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            className="p-4 rounded-lg border neon-border-soft bg-muted/20"
          >
            <div className="flex justify-between items-start mb-2">
              <h4 className="font-semibold neon-text-blue">{rec.project}</h4>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm neon-text-green">{rec.match}% match</span>
              </div>
            </div>
            
            <p className="text-sm neon-text-soft mb-3">{rec.reason}</p>
            
            <div className="flex flex-wrap gap-2">
              {rec.tech.map(tech => (
                <span
                  key={tech}
                  className="px-2 py-1 text-xs rounded-full neon-border-soft neon-text-soft"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Card>
  );
};

// Dynamic Content Generator
export const AIContentGenerator: React.FC<{
  topic: string;
}> = ({ topic }) => {
  const [content, setContent] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const generateContent = async () => {
    setIsGenerating(true);
    
    // Simulate AI content generation
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const contentMap: { [key: string]: string } = {
      'about': "As an AI Full Stack Developer, I bridge the gap between cutting-edge artificial intelligence and robust web applications. My approach combines technical excellence with creative problem-solving to deliver intelligent, user-centric solutions.",
      'skills': "My technical arsenal spans modern web technologies and AI frameworks. From React and Node.js to Python and machine learning libraries, I'm equipped to tackle complex challenges across the full development stack.",
      'projects': "Each project represents a unique challenge solved through innovative thinking and technical expertise. Whether it's AI-powered platforms or scalable web applications, I focus on creating meaningful impact through technology."
    };

    setContent(contentMap[topic] || "I'm constantly learning and evolving my skills to stay at the forefront of technology and deliver exceptional results.");
    setIsGenerating(false);
  };

  useEffect(() => {
    generateContent();
  }, [topic]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="relative"
    >
      {isGenerating ? (
        <div className="flex items-center gap-2 text-cyan-400">
          <div className="flex space-x-1">
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
          <span className="text-sm">AI is generating content...</span>
        </div>
      ) : (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="neon-text-soft leading-relaxed"
        >
          {content}
        </motion.p>
      )}
    </motion.div>
  );
};

export default {
  AIChatAssistant,
  AISkillAnalyzer,
  AIProjectRecommender,
  AIContentGenerator,
};