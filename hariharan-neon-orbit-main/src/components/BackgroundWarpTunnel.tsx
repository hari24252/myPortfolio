import { useEffect, useRef } from 'react';

const BackgroundWarpTunnel = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const setCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    setCanvasSize();

    // Warp tunnel configuration
    const tunnelConfig = {
      segments: 200,
      baseRadius: 50,
      maxRadius: 800,
      rotationSpeed: 0.002,
      pulseSpeed: 0.005,
      colors: [
        { r: 0, g: 255, b: 255 },    // Cyan
        { r: 255, g: 0, b: 255 },    // Magenta
        { r: 0, g: 100, b: 255 },    // Blue
        { r: 255, g: 255, b: 255 },  // White
      ],
      stars: [] as Array<{
        x: number;
        y: number;
        z: number;
        speed: number;
        size: number;
        color: number;
      }>,
      time: 0,
    };

    // Initialize stars for warp effect
    for (let i = 0; i < 500; i++) {
      tunnelConfig.stars.push({
        x: (Math.random() - 0.5) * 2,
        y: (Math.random() - 0.5) * 2,
        z: Math.random() * 1000,
        speed: 2 + Math.random() * 3,
        size: 1 + Math.random() * 2,
        color: Math.floor(Math.random() * tunnelConfig.colors.length),
      });
    }

    const drawTunnel = (time: number) => {
      // Clear with gradient background
      const gradient = ctx.createRadialGradient(
        canvas.width / 2,
        canvas.height / 2,
        0,
        canvas.width / 2,
        canvas.height / 2,
        Math.max(canvas.width, canvas.height) / 2
      );
      gradient.addColorStop(0, 'rgba(0, 0, 10, 0.1)');
      gradient.addColorStop(0.5, 'rgba(0, 0, 20, 0.3)');
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0.8)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      tunnelConfig.time = time * 0.001;

      // Draw warp tunnel segments
      for (let i = 0; i < tunnelConfig.segments; i++) {
        const progress = i / tunnelConfig.segments;
        const radius = tunnelConfig.baseRadius + progress * tunnelConfig.maxRadius;
        const angle = tunnelConfig.time * tunnelConfig.rotationSpeed + progress * Math.PI * 4;
        
        // Pulsing effect
        const pulse = Math.sin(tunnelConfig.time * tunnelConfig.pulseSpeed + progress * 10) * 0.3 + 0.7;
        const currentRadius = radius * pulse;

        // Color cycling
        const colorIndex = Math.floor((progress * 4 + tunnelConfig.time * 0.5) % tunnelConfig.colors.length);
        const color = tunnelConfig.colors[colorIndex];
        
        // Draw tunnel ring
        ctx.beginPath();
        for (let j = 0; j < 64; j++) {
          const segmentAngle = angle + (j / 64) * Math.PI * 2;
          const x = centerX + Math.cos(segmentAngle) * currentRadius;
          const y = centerY + Math.sin(segmentAngle) * currentRadius;
          
          if (j === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.closePath();

        // Gradient stroke for tunnel
        const gradient = ctx.createRadialGradient(
          centerX, centerY, currentRadius - 10,
          centerX, centerY, currentRadius + 10
        );
        gradient.addColorStop(0, `rgba(${color.r}, ${color.g}, ${color.b}, 0)`);
        gradient.addColorStop(0.5, `rgba(${color.r}, ${color.g}, ${color.b}, ${0.3 * pulse})`);
        gradient.addColorStop(1, `rgba(${color.r}, ${color.g}, ${color.b}, 0)`);

        ctx.strokeStyle = gradient;
        ctx.lineWidth = 3 * pulse;
        ctx.stroke();

        // Inner glow
        ctx.beginPath();
        ctx.arc(centerX, centerY, currentRadius, 0, Math.PI * 2);
        const innerGlow = ctx.createRadialGradient(
          centerX, centerY, currentRadius - 20,
          centerX, centerY, currentRadius
        );
        innerGlow.addColorStop(0, `rgba(${color.r}, ${color.g}, ${color.b}, 0.1)`);
        innerGlow.addColorStop(1, `rgba(${color.r}, ${color.g}, ${color.b}, 0)`);
        ctx.fillStyle = innerGlow;
        ctx.fill();
      }

      // Draw warp stars
      tunnelConfig.stars.forEach((star) => {
        star.z -= star.speed;
        if (star.z <= 0) {
          star.z = 1000;
          star.x = (Math.random() - 0.5) * 2;
          star.y = (Math.random() - 0.5) * 2;
        }

        const scale = 1000 / (1000 + star.z);
        const x2d = centerX + star.x * scale * canvas.width * 0.5;
        const y2d = centerY + star.y * scale * canvas.height * 0.5;
        const size = star.size * scale * 2;

        const color = tunnelConfig.colors[star.color];
        const alpha = Math.min(1, (1000 - star.z) / 500);

        // Star glow
        const gradient = ctx.createRadialGradient(x2d, y2d, 0, x2d, y2d, size * 3);
        gradient.addColorStop(0, `rgba(${color.r}, ${color.g}, ${color.b}, ${alpha})`);
        gradient.addColorStop(0.5, `rgba(${color.r}, ${color.g}, ${color.b}, ${alpha * 0.5})`);
        gradient.addColorStop(1, `rgba(${color.r}, ${color.g}, ${color.b}, 0)`);

        ctx.fillStyle = gradient;
        ctx.fillRect(x2d - size * 3, y2d - size * 3, size * 6, size * 6);

        // Star core
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.beginPath();
        ctx.arc(x2d, y2d, size * 0.5, 0, Math.PI * 2);
        ctx.fill();

        // Trail effect
        const trailLength = 5;
        for (let i = 1; i <= trailLength; i++) {
          const trailZ = star.z + i * 10;
          const trailScale = 1000 / (1000 + trailZ);
          const trailX = centerX + star.x * trailScale * canvas.width * 0.5;
          const trailY = centerY + star.y * trailScale * canvas.height * 0.5;
          const trailSize = star.size * trailScale * 2 * (1 - i / trailLength);
          const trailAlpha = alpha * (1 - i / trailLength) * 0.3;

          ctx.fillStyle = `rgba(${color.r}, ${color.g}, ${color.b}, ${trailAlpha})`;
          ctx.beginPath();
          ctx.arc(trailX, trailY, trailSize, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Central energy core
      const corePulse = Math.sin(tunnelConfig.time * 0.01) * 0.2 + 0.8;
      const coreGradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 100 * corePulse);
      coreGradient.addColorStop(0, 'rgba(0, 255, 255, 0.8)');
      coreGradient.addColorStop(0.5, 'rgba(0, 100, 255, 0.4)');
      coreGradient.addColorStop(1, 'rgba(0, 255, 255, 0)');

      ctx.fillStyle = coreGradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, 100 * corePulse, 0, Math.PI * 2);
      ctx.fill();

      // Inner core
      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.beginPath();
      ctx.arc(centerX, centerY, 20 * corePulse, 0, Math.PI * 2);
      ctx.fill();
    };

    let animationId: number;
    const animate = (time: number) => {
      drawTunnel(time);
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    // Handle resize
    const handleResize = () => {
      setCanvasSize();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 w-full h-full"
      style={{
        background: 'radial-gradient(circle at center, #000011 0%, #000033 50%, #000000 100%)',
      }}
    />
  );
};

export default BackgroundWarpTunnel;