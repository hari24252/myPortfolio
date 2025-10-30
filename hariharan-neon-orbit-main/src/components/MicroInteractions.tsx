import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

// Magnetic Button Component
export const MagneticButton: React.FC<{
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  strength?: number;
}> = ({ children, className = '', onClick, strength = 0.5 }) => {
  const ref = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 150 };
  const xSpring = useSpring(x, springConfig);
  const ySpring = useSpring(y, springConfig);

  const rotateX = useTransform(ySpring, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(xSpring, [-0.5, 0.5], [-5, 5]);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;

    const moveX = (distanceX / (rect.width / 2)) * strength;
    const moveY = (distanceY / (rect.height / 2)) * strength;

    x.set(moveX);
    y.set(moveY);
    setPosition({ x: moveX * 10, y: moveY * 10 });
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.button
      ref={ref}
      className={`relative overflow-hidden group ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        x: xSpring,
        y: ySpring,
        rotateX,
        rotateY,
      }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {children}
      
      {/* Animated background effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/10 to-blue-500/0 opacity-0 group-hover:opacity-100"
        style={{
          x: position.x,
          y: position.y,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      />
      
      {/* Border glow effect */}
      <motion.div
        className="absolute inset-0 border-2 border-transparent rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-padding"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <div className="absolute inset-0 rounded-lg bg-background m-0.5" />
      </motion.div>
    </motion.button>
  );
};

// Advanced Cursor Follower
export const CursorFollower: React.FC<{
  size?: number;
  blendMode?: 'difference' | 'normal' | 'multiply';
}> = ({ size = 20, blendMode = 'difference' }) => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const positionRef = useRef({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    if (!cursorRef.current) return;

    const updateCursor = (e: MouseEvent) => {
      positionRef.current = { x: e.clientX, y: e.clientY };
      
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
      }

      // Check if hovering over clickable elements
      const target = e.target as HTMLElement;
      const isClickable = target.closest('button, a, [role="button"], [data-clickable]');
      setIsPointer(!!isClickable);
    };

    const handleMouseEnter = () => setIsHidden(false);
    const handleMouseLeave = () => setIsHidden(true);

    document.addEventListener('mousemove', updateCursor);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);

    // Hide cursor when scrolling
    let scrollTimeout: NodeJS.Timeout;
    const handleScroll = () => {
      setIsHidden(true);
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => setIsHidden(false), 100);
    };
    
    window.addEventListener('scroll', handleScroll);

    return () => {
      document.removeEventListener('mousemove', updateCursor);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(scrollTimeout);
    };
  }, []);

  return (
    <motion.div
      ref={cursorRef}
      className="fixed pointer-events-none z-50 mix-blend-difference"
      style={{
        width: size,
        height: size,
        x: '-50%',
        y: '-50%',
        blendMode: blendMode as any,
      }}
      animate={{
        scale: isHidden ? 0 : isPointer ? 1.5 : 1,
        opacity: isHidden ? 0 : 1,
        backgroundColor: isPointer ? '#00ffff' : '#ffffff',
      }}
      transition={{
        type: "spring",
        stiffness: 500,
        damping: 28,
      }}
    >
      {/* Outer ring */}
      <motion.div
        className="absolute inset-0 rounded-full border-2 border-cyan-400"
        animate={{
          scale: isPointer ? 1.8 : 1.2,
          opacity: isPointer ? 0.6 : 0.3,
        }}
        transition={{ type: "spring", stiffness: 400, damping: 15 }}
      />
      
      {/* Inner dot */}
      <motion.div
        className="absolute inset-1 rounded-full bg-current"
        animate={{
          scale: isPointer ? 0.8 : 1,
        }}
        transition={{ type: "spring", stiffness: 400, damping: 15 }}
      />
    </motion.div>
  );
};

// Scroll Progress Indicator
export const ScrollProgress: React.FC<{
  height?: number;
  color?: string;
}> = ({ height = 3, color = 'linear-gradient(90deg, #00ffff, #0080ff)' }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollProgress = docHeight > 0 ? scrollTop / docHeight : 0;
      setProgress(scrollProgress);
    };

    window.addEventListener('scroll', updateProgress);
    updateProgress();

    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  return (
    <div
      className="fixed top-0 left-0 w-full z-50 pointer-events-none"
      style={{ height }}
    >
      <motion.div
        className="h-full"
        style={{
          background: color,
          width: `${progress * 100}%`,
        }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
      />
    </div>
  );
};

// Hover Sound Effect (optional)
export const useHoverSound = (soundUrl?: string) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (soundUrl) {
      audioRef.current = new Audio(soundUrl);
      audioRef.current.volume = 0.1;
    }
  }, [soundUrl]);

  const playHoverSound = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});
    }
  };

  return playHoverSound;
};

// Text Reveal Animation
export const TextReveal: React.FC<{
  children: string;
  className?: string;
  delay?: number;
  duration?: number;
}> = ({ children, className = '', delay = 0, duration = 0.5 }) => {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '100%' }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{
          duration,
          delay,
          ease: [0.25, 0.1, 0.25, 1],
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};

// Particle Burst Effect
export const ParticleBurst: React.FC<{
  trigger: boolean;
  count?: number;
  colors?: string[];
}> = ({ trigger, count = 15, colors = ['#00ffff', '#0080ff', '#ff00ff', '#ffffff'] }) => {
  const particles = Array.from({ length: count }, (_, i) => ({
    id: i,
    angle: (i * 360) / count,
    distance: 30 + Math.random() * 50,
    size: 2 + Math.random() * 4,
    color: colors[Math.floor(Math.random() * colors.length)],
    duration: 0.5 + Math.random() * 0.5,
  }));

  if (!trigger) return null;

  return (
    <div className="absolute inset-0 pointer-events-none">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full"
          style={{
            width: particle.size,
            height: particle.size,
            backgroundColor: particle.color,
            left: '50%',
            top: '50%',
          }}
          initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
          animate={{
            x: Math.cos((particle.angle * Math.PI) / 180) * particle.distance,
            y: Math.sin((particle.angle * Math.PI) / 180) * particle.distance,
            opacity: 0,
            scale: 0,
          }}
          transition={{
            duration: particle.duration,
            ease: 'easeOut',
          }}
        />
      ))}
    </div>
  );
};

// Staggered List Animation
export const StaggeredList: React.FC<{
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
}> = ({ children, className = '', staggerDelay = 0.1 }) => {
  return (
    <motion.div className={className}>
      {React.Children.map(children, (child, index) => (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{
            duration: 0.6,
            delay: index * staggerDelay,
            ease: [0.25, 0.1, 0.25, 1],
          }}
        >
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
};

// Floating Action Button with Micro-interactions
export const FloatingActionButton: React.FC<{
  icon: React.ReactNode;
  onClick?: () => void;
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
}> = ({ icon, onClick, position = 'bottom-right' }) => {
  const positionClasses = {
    'bottom-right': 'bottom-6 right-6',
    'bottom-left': 'bottom-6 left-6',
    'top-right': 'top-6 right-6',
    'top-left': 'top-6 left-6',
  };

  return (
    <motion.button
      className={`fixed z-40 w-14 h-14 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 shadow-lg flex items-center justify-center text-white ${positionClasses[position]}`}
      onClick={onClick}
      whileHover={{ scale: 1.1, rotate: 5 }}
      whileTap={{ scale: 0.9, rotate: -5 }}
      animate={{
        y: [0, -10, 0],
      }}
      transition={{
        y: {
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        },
      }}
    >
      {icon}
    </motion.button>
  );
};

export default {
  MagneticButton,
  CursorFollower,
  ScrollProgress,
  useHoverSound,
  TextReveal,
  ParticleBurst,
  StaggeredList,
  FloatingActionButton,
};