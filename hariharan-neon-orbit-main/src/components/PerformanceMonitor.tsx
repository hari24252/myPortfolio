import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Zap, Gauge, Clock, Cpu, Eye } from 'lucide-react';
import { Card } from './ui/card';

// Performance Metrics Hook
export const usePerformanceMonitor = () => {
  const [metrics, setMetrics] = useState({
    fps: 0,
    memory: 0,
    loadTime: 0,
    interactions: 0,
    scrollDepth: 0,
    timeOnPage: 0,
    coreWebVitals: {
      lcp: 0,
      fid: 0,
      cls: 0,
      inp: 0,
      ttfb: 0,
    }
  });

  const [isVisible, setIsVisible] = useState(false);
  const frameCount = useRef(0);
  const lastTime = useRef(performance.now());
  const startTime = useRef(performance.now());
  const interactionCount = useRef(0);
  const maxScrollDepth = useRef(0);

  // FPS Counter
  useEffect(() => {
    const calculateFPS = (currentTime: number) => {
      frameCount.current++;
      
      if (currentTime >= lastTime.current + 1000) {
        setMetrics(prev => ({
          ...prev,
          fps: Math.round((frameCount.current * 1000) / (currentTime - lastTime.current))
        }));
        frameCount.current = 0;
        lastTime.current = currentTime;
      }
      
      requestAnimationFrame(calculateFPS);
    };
    
    requestAnimationFrame(calculateFPS);
  }, []);

  // Memory Usage (if supported)
  useEffect(() => {
    if ('memory' in performance) {
      const memoryInfo = (performance as any).memory;
      setMetrics(prev => ({
        ...prev,
        memory: Math.round(memoryInfo.usedJSHeapSize / 1048576) // Convert to MB
      }));
    }

    const memoryInterval = setInterval(() => {
      if ('memory' in performance) {
        const memoryInfo = (performance as any).memory;
        setMetrics(prev => ({
          ...prev,
          memory: Math.round(memoryInfo.usedJSHeapSize / 1048576)
        }));
      }
    }, 2000);

    return () => clearInterval(memoryInterval);
  }, []);

  // Page Load Time
  useEffect(() => {
    const loadTime = performance.now() - startTime.current;
    setMetrics(prev => ({
      ...prev,
      loadTime: Math.round(loadTime)
    }));
  }, []);

  // User Interactions Counter
  useEffect(() => {
    const handleInteraction = () => {
      interactionCount.current++;
      setMetrics(prev => ({
        ...prev,
        interactions: interactionCount.current
      }));
    };

    document.addEventListener('click', handleInteraction);
    document.addEventListener('keydown', handleInteraction);
    
    return () => {
      document.removeEventListener('click', handleInteraction);
      document.removeEventListener('keydown', handleInteraction);
    };
  }, []);

  // Scroll Depth Tracking
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = (scrollTop / docHeight) * 100;
      
      if (scrollPercent > maxScrollDepth.current) {
        maxScrollDepth.current = scrollPercent;
        setMetrics(prev => ({
          ...prev,
          scrollDepth: Math.round(maxScrollDepth.current)
        }));
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Time on Page
  useEffect(() => {
    const interval = setInterval(() => {
      const timeOnPage = Math.round((performance.now() - startTime.current) / 1000);
      setMetrics(prev => ({
        ...prev,
        timeOnPage
      }));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Core Web Vitals (Simulated - in real app, use web-vitals library)
  useEffect(() => {
    // Simulate Core Web Vitals collection
    setTimeout(() => {
      setMetrics(prev => ({
        ...prev,
        coreWebVitals: {
          lcp: 1200 + Math.random() * 500, // Largest Contentful Paint
          fid: 80 + Math.random() * 50,    // First Input Delay
          cls: 0.05 + Math.random() * 0.1, // Cumulative Layout Shift
          inp: 120 + Math.random() * 80,   // Interaction to Next Paint
          ttfb: 200 + Math.random() * 100, // Time to First Byte
        }
      }));
    }, 2000);
  }, []);

  // Performance scoring
  const getPerformanceScore = () => {
    const { fps, coreWebVitals } = metrics;
    let score = 100;

    // FPS scoring (target: 60fps)
    if (fps < 30) score -= 30;
    else if (fps < 50) score -= 15;
    else if (fps < 60) score -= 5;

    // LCP scoring (target: <2500ms)
    if (coreWebVitals.lcp > 4000) score -= 30;
    else if (coreWebVitals.lcp > 3000) score -= 20;
    else if (coreWebVitals.lcp > 2500) score -= 10;

    // CLS scoring (target: <0.1)
    if (coreWebVitals.cls > 0.25) score -= 20;
    else if (coreWebVitals.cls > 0.1) score -= 10;

    // INP scoring (target: <200ms)
    if (coreWebVitals.inp > 500) score -= 20;
    else if (coreWebVitals.inp > 300) score -= 10;

    return Math.max(0, Math.round(score));
  };

  const getPerformanceColor = (score: number) => {
    if (score >= 90) return 'text-green-400';
    if (score >= 70) return 'text-yellow-400';
    if (score >= 50) return 'text-orange-400';
    return 'text-red-400';
  };

  const getPerformanceStatus = (score: number) => {
    if (score >= 90) return 'Excellent';
    if (score >= 70) return 'Good';
    if (score >= 50) return 'Needs Improvement';
    return 'Poor';
  };

  return {
    metrics,
    isVisible,
    setIsVisible,
    performanceScore: getPerformanceScore(),
    performanceColor: getPerformanceColor(getPerformanceScore()),
    performanceStatus: getPerformanceStatus(getPerformanceScore()),
  };
};

// Performance Dashboard Component
export const PerformanceDashboard: React.FC<{
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
}> = ({ position = 'top-right' }) => {
  const {
    metrics,
    isVisible,
    setIsVisible,
    performanceScore,
    performanceColor,
    performanceStatus,
  } = usePerformanceMonitor();

  const positionClasses = {
    'top-right': 'top-6 right-6',
    'top-left': 'top-6 left-6',
    'bottom-right': 'bottom-6 right-6',
    'bottom-left': 'bottom-6 left-6',
  };

  return (
    <div className={`fixed z-40 ${positionClasses[position]}`}>
      {/* Toggle Button */}
      <motion.button
        onClick={() => setIsVisible(!isVisible)}
        className={`w-12 h-12 rounded-full flex items-center justify-center ${
          performanceScore >= 90 
            ? 'bg-green-500/20 text-green-400 border border-green-500/50' 
            : performanceScore >= 70
            ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/50'
            : 'bg-red-500/20 text-red-400 border border-red-500/50'
        }`}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        animate={{
          scale: performanceScore < 70 ? [1, 1.1, 1] : 1,
        }}
        transition={{
          scale: {
            duration: 2,
            repeat: performanceScore < 70 ? Infinity : 0,
          },
        }}
        title={`Performance: ${performanceStatus} (${performanceScore}/100)`}
      >
        <Activity size={20} />
        
        {/* Performance indicator dot */}
        <div className={`absolute -top-1 -right-1 w-3 h-3 rounded-full ${
          performanceScore >= 90 ? 'bg-green-400' :
          performanceScore >= 70 ? 'bg-yellow-400' :
          'bg-red-400 animate-pulse'
        }`} />
      </motion.button>

      {/* Dashboard Panel */}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className="absolute top-16 right-0 w-80"
          >
            <Card className="p-4 neon-border-blue bg-background/95 backdrop-blur-md shadow-2xl">
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Gauge className="h-5 w-5 neon-text-blue" />
                  <h3 className="font-semibold neon-text">Performance Monitor</h3>
                </div>
                <button
                  onClick={() => setIsVisible(false)}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  ×
                </button>
              </div>

              {/* Overall Score */}
              <div className="mb-4 p-3 rounded-lg bg-muted/30 border neon-border-soft">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium neon-text-soft">Overall Score</span>
                  <span className={`text-lg font-bold ${performanceColor}`}>
                    {performanceScore}/100
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <motion.div
                    className={`h-2 rounded-full ${
                      performanceScore >= 90 ? 'bg-green-400' :
                      performanceScore >= 70 ? 'bg-yellow-400' :
                      'bg-red-400'
                    }`}
                    initial={{ width: 0 }}
                    animate={{ width: `${performanceScore}%` }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                  />
                </div>
                <div className="text-xs text-center mt-1 neon-text-soft">
                  Status: {performanceStatus}
                </div>
              </div>

              {/* Real-time Metrics */}
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  {/* FPS */}
                  <div className="flex items-center gap-2 p-2 rounded border neon-border-soft bg-muted/20">
                    <Zap className="h-4 w-4 neon-text-green" />
                    <div>
                      <div className="text-xs neon-text-soft">FPS</div>
                      <div className={`text-sm font-semibold ${
                        metrics.fps >= 50 ? 'neon-text-green' :
                        metrics.fps >= 30 ? 'neon-text-yellow' : 'neon-text-red'
                      }`}>
                        {metrics.fps}
                      </div>
                    </div>
                  </div>

                  {/* Memory */}
                  <div className="flex items-center gap-2 p-2 rounded border neon-border-soft bg-muted/20">
                    <Cpu className="h-4 w-4 neon-text-blue" />
                    <div>
                      <div className="text-xs neon-text-soft">Memory</div>
                      <div className="text-sm font-semibold neon-text-blue">
                        {metrics.memory}MB
                      </div>
                    </div>
                  </div>

                  {/* Load Time */}
                  <div className="flex items-center gap-2 p-2 rounded border neon-border-soft bg-muted/20">
                    <Clock className="h-4 w-4 neon-text-purple" />
                    <div>
                      <div className="text-xs neon-text-soft">Load Time</div>
                      <div className="text-sm font-semibold neon-text-purple">
                        {metrics.loadTime}ms
                      </div>
                    </div>
                  </div>

                  {/* Interactions */}
                  <div className="flex items-center gap-2 p-2 rounded border neon-border-soft bg-muted/20">
                    <Activity className="h-4 w-4 neon-text-pink" />
                    <div>
                      <div className="text-xs neon-text-soft">Interactions</div>
                      <div className="text-sm font-semibold neon-text-pink">
                        {metrics.interactions}
                      </div>
                    </div>
                  </div>
                </div>

                {/* User Engagement */}
                <div className="p-2 rounded border neon-border-soft bg-muted/20">
                  <div className="flex items-center gap-2 mb-2">
                    <Eye className="h-4 w-4 neon-text-cyan" />
                    <span className="text-xs font-medium neon-text-soft">User Engagement</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <div className="neon-text-soft">Scroll Depth</div>
                      <div className="font-semibold neon-text-blue">{metrics.scrollDepth}%</div>
                    </div>
                    <div>
                      <div className="neon-text-soft">Time on Page</div>
                      <div className="font-semibold neon-text-green">{metrics.timeOnPage}s</div>
                    </div>
                  </div>
                </div>

                {/* Core Web Vitals */}
                <div className="p-2 rounded border neon-border-soft bg-muted/20">
                  <div className="text-xs font-medium neon-text-soft mb-2">Core Web Vitals</div>
                  <div className="space-y-1 text-xs">
                    {Object.entries(metrics.coreWebVitals).map(([key, value]) => (
                      <div key={key} className="flex justify-between">
                        <span className="neon-text-soft capitalize">{key}</span>
                        <span className={`font-mono ${
                          (key === 'lcp' && value < 2500) || 
                          (key === 'fid' && value < 100) || 
                          (key === 'cls' && value < 0.1) ||
                          (key === 'inp' && value < 200) ||
                          (key === 'ttfb' && value < 300)
                            ? 'neon-text-green' : 'neon-text-red'
                        }`}>
                          {key === 'cls' ? value.toFixed(3) : `${Math.round(value)}ms`}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Performance Tips */}
              {performanceScore < 90 && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-3 p-2 rounded border neon-border-yellow bg-yellow-500/10"
                >
                  <div className="text-xs neon-text-yellow">
                    <strong>Tip:</strong> {performanceScore < 70 
                      ? 'Consider optimizing images and reducing JavaScript bundle size' 
                      : 'Small optimizations could improve user experience'}
                  </div>
                </motion.div>
              )}
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Performance Optimizer Component
export const PerformanceOptimizer: React.FC<{
  children: React.ReactNode;
  fallback?: React.ReactNode;
}> = ({ children, fallback }) => {
  const [shouldRender, setShouldRender] = useState(true);
  const [isSlowConnection, setIsSlowConnection] = useState(false);

  useEffect(() => {
    // Check connection speed
    if ('connection' in navigator) {
      const connection = (navigator as any).connection;
      if (connection) {
        setIsSlowConnection(connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g');
      }
    }

    // Monitor rendering performance
    const observer = new PerformanceObserver((list) => {
      list.getEntries().forEach((entry) => {
        if (entry.entryType === 'longtask') {
          console.warn('Long task detected:', entry);
        }
      });
    });

    observer.observe({ entryTypes: ['longtask'] });

    return () => observer.disconnect();
  }, []);

  // Adaptive rendering based on performance
  if (!shouldRender && fallback) {
    return <>{fallback}</>;
  }

  return (
    <div className="performance-optimized">
      {children}
    </div>
  );
};

// Resource Preloader
export const ResourcePreloader: React.FC<{
  resources: string[];
  onLoad?: () => void;
}> = ({ resources, onLoad }) => {
  const [loadedCount, setLoadedCount] = useState(0);

  useEffect(() => {
    const preloadResources = async () => {
      for (const resource of resources) {
        try {
          await fetch(resource, { method: 'HEAD' });
          setLoadedCount(prev => prev + 1);
        } catch (error) {
          console.warn(`Failed to preload: ${resource}`);
        }
      }
      onLoad?.();
    };

    preloadResources();
  }, [resources, onLoad]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background" 
         style={{ display: loadedCount === resources.length ? 'none' : 'flex' }}>
      <div className="text-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-8 h-8 border-2 border-cyan-400 border-t-transparent rounded-full mx-auto mb-4"
        />
        <p className="text-sm neon-text-soft">
          Loading resources... {loadedCount}/{resources.length}
        </p>
      </div>
    </div>
  );
};

export default {
  usePerformanceMonitor,
  PerformanceDashboard,
  PerformanceOptimizer,
  ResourcePreloader,
};