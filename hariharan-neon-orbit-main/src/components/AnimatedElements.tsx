import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const AnimatedElements = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const floatingElements = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 20 + 10,
    color: ['cyan', 'pink', 'purple', 'green', 'orange', 'blue'][i % 6],
    delay: Math.random() * 2,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-5 overflow-hidden">
      {/* Floating geometric shapes */}
      {floatingElements.map((element) => (
        <motion.div
          key={element.id}
          className={`absolute w-${Math.floor(element.size / 4)} h-${Math.floor(element.size / 4)} opacity-20`}
          style={{
            left: `${element.x}%`,
            top: `${element.y}%`,
            background: `linear-gradient(45deg, hsl(var(--neon-${element.color})), transparent)`,
            borderRadius: element.id % 3 === 0 ? '50%' : element.id % 3 === 1 ? '0' : '20%',
            filter: 'blur(1px)',
          }}
          animate={{
            x: [0, 30, -30, 0],
            y: [0, -30, 30, 0],
            rotate: [0, 180, 360],
            scale: [1, 1.2, 0.8, 1],
          }}
          transition={{
            duration: 8 + element.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Mouse follower */}
      <motion.div
        className="absolute w-4 h-4 rounded-full bg-gradient-to-r from-cyan-400 to-pink-400 opacity-30"
        style={{
          left: mousePosition.x - 8,
          top: mousePosition.y - 8,
        }}
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Animated lines */}
      {Array.from({ length: 6 }, (_, i) => (
        <motion.div
          key={`line-${i}`}
          className="absolute h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-20"
          style={{
            left: `${i * 16.66}%`,
            top: `${20 + i * 15}%`,
            width: '200px',
            transform: 'rotate(45deg)',
          }}
          animate={{
            x: [-100, 100, -100],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: 4 + i,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.5,
          }}
        />
      ))}

      {/* Pulsing circles */}
      {Array.from({ length: 8 }, (_, i) => (
        <motion.div
          key={`circle-${i}`}
          className="absolute rounded-full border-2 border-cyan-400 opacity-10"
          style={{
            left: `${10 + i * 12}%`,
            top: `${30 + (i % 3) * 20}%`,
            width: `${50 + i * 10}px`,
            height: `${50 + i * 10}px`,
          }}
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.1, 0.3, 0.1],
            rotate: [0, 360],
          }}
          transition={{
            duration: 6 + i,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.8,
          }}
        />
      ))}

      {/* Matrix-style rain effect */}
      {Array.from({ length: 20 }, (_, i) => (
        <motion.div
          key={`matrix-${i}`}
          className="absolute text-green-400 text-xs font-mono opacity-20"
          style={{
            left: `${i * 5}%`,
            top: '-20px',
          }}
          animate={{
            y: [0, window.innerHeight + 20],
            opacity: [0, 0.8, 0],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 2,
          }}
        >
          {String.fromCharCode(0x30A0 + Math.random() * 96)}
        </motion.div>
      ))}
    </div>
  );
};

export default AnimatedElements;


