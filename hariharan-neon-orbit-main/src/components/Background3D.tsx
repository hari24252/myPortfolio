import { useEffect, useRef } from 'react';

const Background3D = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    interface Particle {
      x: number;
      y: number;
      z: number;
      vx: number;
      vy: number;
      vz: number;
      rotation: number;
      rotationSpeed: number;
      size: number;
      color: string;
      shape: 'circle' | 'square' | 'triangle' | 'hexagon';
      pulsePhase: number;
      pulseSpeed: number;
    }

    const particles: Particle[] = [];
    const particleCount = 80;
    const neonColors = [
      'hsl(210, 100%, 60%)', // blue
      'hsl(180, 100%, 50%)', // cyan
      'hsl(0, 0%, 100%)',    // white
      'hsl(210, 100%, 40%)', // darker blue
      'hsl(180, 100%, 40%)', // darker cyan
      'hsl(0, 0%, 80%)'      // light gray
    ];
    const shapes: ('circle' | 'square' | 'triangle' | 'hexagon')[] = ['circle', 'square', 'triangle', 'hexagon'];

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        z: Math.random() * 1000,
        vx: (Math.random() - 0.5) * 1.5,
        vy: (Math.random() - 0.5) * 1.5,
        vz: (Math.random() - 0.5) * 5,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.1,
        size: Math.random() * 4 + 2,
        color: neonColors[Math.floor(Math.random() * neonColors.length)],
        shape: shapes[Math.floor(Math.random() * shapes.length)],
        pulsePhase: Math.random() * Math.PI * 2,
        pulseSpeed: Math.random() * 0.05 + 0.02,
      });
    }

    const animate = () => {
      // Create gradient background
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      gradient.addColorStop(0, 'rgba(0, 0, 0, 0.1)');
      gradient.addColorStop(0.5, 'rgba(0, 0, 0, 0.05)');
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0.1)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach((particle, i) => {
        // Update position
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.z += particle.vz;
        particle.rotation += particle.rotationSpeed;
        particle.pulsePhase += particle.pulseSpeed;

        // Wrap around edges
        if (particle.x < 0) particle.x = canvas.width;
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.y < 0) particle.y = canvas.height;
        if (particle.y > canvas.height) particle.y = 0;
        if (particle.z < 0) particle.z = 1000;
        if (particle.z > 1000) particle.z = 0;

        // Calculate 3D perspective
        const scale = 1000 / (1000 + particle.z);
        const x2d = particle.x * scale + canvas.width / 2 * (1 - scale);
        const y2d = particle.y * scale + canvas.height / 2 * (1 - scale);
        const pulseSize = 1 + Math.sin(particle.pulsePhase) * 0.5;
        const size = particle.size * scale * pulseSize;

        // Draw particle with enhanced glow
        ctx.save();
        ctx.translate(x2d, y2d);
        ctx.rotate(particle.rotation);

        // Enhanced glow effect with color
        const glowGradient = ctx.createRadialGradient(0, 0, 0, 0, 0, size * 4);
        glowGradient.addColorStop(0, particle.color.replace(')', ', 0.8)'));
        glowGradient.addColorStop(0.3, particle.color.replace(')', ', 0.4)'));
        glowGradient.addColorStop(0.6, particle.color.replace(')', ', 0.2)'));
        glowGradient.addColorStop(1, particle.color.replace(')', ', 0)'));
        ctx.fillStyle = glowGradient;
        ctx.fillRect(-size * 4, -size * 4, size * 8, size * 8);

        // Draw shape based on particle type
        ctx.fillStyle = particle.color.replace(')', ', 0.9)');
        ctx.strokeStyle = particle.color.replace(')', ', 0.6)');
        ctx.lineWidth = 2;

        switch (particle.shape) {
          case 'circle':
            ctx.beginPath();
            ctx.arc(0, 0, size, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            break;
          case 'square':
            ctx.fillRect(-size, -size, size * 2, size * 2);
            ctx.strokeRect(-size, -size, size * 2, size * 2);
            break;
          case 'triangle':
            ctx.beginPath();
            ctx.moveTo(0, -size);
            ctx.lineTo(-size * 0.866, size * 0.5);
            ctx.lineTo(size * 0.866, size * 0.5);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            break;
          case 'hexagon':
            ctx.beginPath();
            for (let j = 0; j < 6; j++) {
              const angle = (j * Math.PI) / 3;
              const x = Math.cos(angle) * size;
              const y = Math.sin(angle) * size;
              if (j === 0) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            }
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            break;
        }

        // Add inner glow
        const innerGlow = ctx.createRadialGradient(0, 0, 0, 0, 0, size * 0.5);
        innerGlow.addColorStop(0, 'rgba(255, 255, 255, 0.8)');
        innerGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = innerGlow;
        ctx.beginPath();
        ctx.arc(0, 0, size * 0.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();

        // Connect nearby particles with enhanced effects
        for (let j = i + 1; j < particles.length; j++) {
          const other = particles[j];
          const dx = particle.x - other.x;
          const dy = particle.y - other.y;
          const dz = particle.z - other.z;
          const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);

          if (distance < 300) {
            const otherScale = 1000 / (1000 + other.z);
            const ox2d = other.x * otherScale + canvas.width / 2 * (1 - otherScale);
            const oy2d = other.y * otherScale + canvas.height / 2 * (1 - otherScale);

            // Create gradient line
            const lineGradient = ctx.createLinearGradient(x2d, y2d, ox2d, oy2d);
            lineGradient.addColorStop(0, particle.color.replace(')', ', 0.3)'));
            lineGradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.1)');
            lineGradient.addColorStop(1, other.color.replace(')', ', 0.3)'));

            ctx.beginPath();
            ctx.moveTo(x2d, y2d);
            ctx.lineTo(ox2d, oy2d);
            ctx.strokeStyle = lineGradient;
            ctx.lineWidth = (1 - distance / 300) * 2;
            ctx.stroke();

            // Add pulsing effect to connections
            if (Math.sin(Date.now() * 0.001 + i) > 0.5) {
              ctx.beginPath();
              ctx.moveTo(x2d, y2d);
              ctx.lineTo(ox2d, oy2d);
              ctx.strokeStyle = `rgba(255, 255, 255, ${0.1 * (1 - distance / 300)})`;
              ctx.lineWidth = (1 - distance / 300) * 0.5;
              ctx.stroke();
            }
          }
        }
      });

      requestAnimationFrame(animate);
    };

    // Mouse interaction
    let mouseX = canvas.width / 2;
    let mouseY = canvas.height / 2;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    // Enhanced animation with mouse interaction
    const enhancedAnimate = () => {
      // Create animated gradient background
      const time = Date.now() * 0.001;
      const gradient = ctx.createRadialGradient(
        canvas.width / 2 + Math.sin(time) * 100,
        canvas.height / 2 + Math.cos(time) * 100,
        0,
        canvas.width / 2,
        canvas.height / 2,
        Math.max(canvas.width, canvas.height)
      );
      gradient.addColorStop(0, 'rgba(0, 0, 0, 0.1)');
      gradient.addColorStop(0.5, 'rgba(0, 0, 0, 0.05)');
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0.1)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Add mouse influence to particles
      particles.forEach((particle, i) => {
        // Update position with mouse influence
        const mouseInfluence = 0.1;
        const dx = mouseX - particle.x;
        const dy = mouseY - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 200) {
          const force = (200 - distance) / 200;
          particle.vx += (dx / distance) * force * mouseInfluence;
          particle.vy += (dy / distance) * force * mouseInfluence;
        }

        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.z += particle.vz;
        particle.rotation += particle.rotationSpeed;
        particle.pulsePhase += particle.pulseSpeed;

        // Apply damping
        particle.vx *= 0.99;
        particle.vy *= 0.99;

        // Wrap around edges
        if (particle.x < 0) particle.x = canvas.width;
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.y < 0) particle.y = canvas.height;
        if (particle.y > canvas.height) particle.y = 0;
        if (particle.z < 0) particle.z = 1000;
        if (particle.z > 1000) particle.z = 0;

        // Calculate 3D perspective
        const scale = 1000 / (1000 + particle.z);
        const x2d = particle.x * scale + canvas.width / 2 * (1 - scale);
        const y2d = particle.y * scale + canvas.height / 2 * (1 - scale);
        const pulseSize = 1 + Math.sin(particle.pulsePhase) * 0.5;
        const size = particle.size * scale * pulseSize;

        // Draw particle with enhanced glow
        ctx.save();
        ctx.translate(x2d, y2d);
        ctx.rotate(particle.rotation);

        // Enhanced glow effect with color
        const glowGradient = ctx.createRadialGradient(0, 0, 0, 0, 0, size * 4);
        glowGradient.addColorStop(0, particle.color.replace(')', ', 0.8)'));
        glowGradient.addColorStop(0.3, particle.color.replace(')', ', 0.4)'));
        glowGradient.addColorStop(0.6, particle.color.replace(')', ', 0.2)'));
        glowGradient.addColorStop(1, particle.color.replace(')', ', 0)'));
        ctx.fillStyle = glowGradient;
        ctx.fillRect(-size * 4, -size * 4, size * 8, size * 8);

        // Draw shape based on particle type
        ctx.fillStyle = particle.color.replace(')', ', 0.9)');
        ctx.strokeStyle = particle.color.replace(')', ', 0.6)');
        ctx.lineWidth = 2;

        switch (particle.shape) {
          case 'circle':
            ctx.beginPath();
            ctx.arc(0, 0, size, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            break;
          case 'square':
            ctx.fillRect(-size, -size, size * 2, size * 2);
            ctx.strokeRect(-size, -size, size * 2, size * 2);
            break;
          case 'triangle':
            ctx.beginPath();
            ctx.moveTo(0, -size);
            ctx.lineTo(-size * 0.866, size * 0.5);
            ctx.lineTo(size * 0.866, size * 0.5);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            break;
          case 'hexagon':
            ctx.beginPath();
            for (let j = 0; j < 6; j++) {
              const angle = (j * Math.PI) / 3;
              const x = Math.cos(angle) * size;
              const y = Math.sin(angle) * size;
              if (j === 0) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            }
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            break;
        }

        // Add inner glow
        const innerGlow = ctx.createRadialGradient(0, 0, 0, 0, 0, size * 0.5);
        innerGlow.addColorStop(0, 'rgba(255, 255, 255, 0.8)');
        innerGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = innerGlow;
        ctx.beginPath();
        ctx.arc(0, 0, size * 0.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();

        // Connect nearby particles with enhanced effects
        for (let j = i + 1; j < particles.length; j++) {
          const other = particles[j];
          const dx = particle.x - other.x;
          const dy = particle.y - other.y;
          const dz = particle.z - other.z;
          const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);

          if (distance < 300) {
            const otherScale = 1000 / (1000 + other.z);
            const ox2d = other.x * otherScale + canvas.width / 2 * (1 - otherScale);
            const oy2d = other.y * otherScale + canvas.height / 2 * (1 - otherScale);

            // Create gradient line
            const lineGradient = ctx.createLinearGradient(x2d, y2d, ox2d, oy2d);
            lineGradient.addColorStop(0, particle.color.replace(')', ', 0.3)'));
            lineGradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.1)');
            lineGradient.addColorStop(1, other.color.replace(')', ', 0.3)'));

            ctx.beginPath();
            ctx.moveTo(x2d, y2d);
            ctx.lineTo(ox2d, oy2d);
            ctx.strokeStyle = lineGradient;
            ctx.lineWidth = (1 - distance / 300) * 2;
            ctx.stroke();

            // Add pulsing effect to connections
            if (Math.sin(Date.now() * 0.001 + i) > 0.5) {
              ctx.beginPath();
              ctx.moveTo(x2d, y2d);
              ctx.lineTo(ox2d, oy2d);
              ctx.strokeStyle = `rgba(255, 255, 255, ${0.1 * (1 - distance / 300)})`;
              ctx.lineWidth = (1 - distance / 300) * 0.5;
              ctx.stroke();
            }
          }
        }
      });

      requestAnimationFrame(enhancedAnimate);
    };

    enhancedAnimate();

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 w-full h-full"
      style={{ 
        background: 'radial-gradient(circle at center, #000000 0%, #000011 50%, #000000 100%)',
        filter: 'blur(0.5px)'
      }}
    />
  );
};

export default Background3D;
