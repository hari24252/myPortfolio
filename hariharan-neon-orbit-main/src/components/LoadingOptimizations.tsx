import React, { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';

// Lazy load heavy components
const BackgroundWarpTunnel = lazy(() => import('./BackgroundWarpTunnel'));
const Projects = lazy(() => import('./Projects'));
const Skills = lazy(() => import('./Skills'));
const About = lazy(() => import('./About'));

// Skeleton Loaders
export const HeroSkeleton = () => (
  <div className="min-h-screen flex items-center justify-center pt-16">
    <div className="container mx-auto px-4">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        {/* Left Content Skeleton */}
        <div className="space-y-6">
          <div className="floating-text-box p-6 rounded-lg slide-in-left">
            <div className="h-12 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-lg mb-4 animate-pulse"></div>
            <div className="h-8 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-lg mb-6 animate-pulse"></div>
            <div className="h-6 bg-gradient-to-r from-cyan-500/20 to-transparent rounded-lg mb-4 animate-pulse"></div>
            <div className="h-6 bg-gradient-to-r from-blue-500/20 to-transparent rounded-lg w-3/4 animate-pulse"></div>
          </div>
          
          <div className="flex flex-wrap gap-4 mt-8">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="h-12 w-32 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-lg animate-pulse"
                style={{ animationDelay: `${i * 0.1}s` }}
              ></div>
            ))}
          </div>
        </div>

        {/* Right Content Skeleton */}
        <div className="flex justify-center">
          <div className="floating-text-box p-8 rounded-lg slide-in-right">
            <div className="w-64 h-64 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export const SkillsSkeleton = () => (
  <div className="min-h-screen py-20">
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <div className="h-16 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-lg w-64 mx-auto mb-4 animate-pulse"></div>
        <div className="h-8 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-lg w-96 mx-auto animate-pulse"></div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[...Array(6)].map((_, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="floating-text-box p-6 h-64 rounded-lg"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-lg animate-pulse"></div>
              <div className="h-8 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-lg flex-1 animate-pulse"></div>
            </div>
            <div className="space-y-3">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="h-4 bg-gradient-to-r from-blue-500/20 to-transparent rounded animate-pulse"
                  style={{ width: `${Math.random() * 40 + 60}%` }}
                ></div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </div>
);

export const ProjectsSkeleton = () => (
  <div className="min-h-screen py-20">
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <div className="h-16 bg-gradient-to-r from-cyan-500/20 to-pink-500/20 rounded-lg w-80 mx-auto mb-4 animate-pulse"></div>
        <div className="h-8 bg-gradient-to-r from-pink-500/20 to-cyan-500/20 rounded-lg w-96 mx-auto animate-pulse"></div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {[...Array(3)].map((_, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.2 }}
            className="floating-text-box p-6 h-80 rounded-lg"
          >
            <div className="h-8 bg-gradient-to-r from-cyan-500/20 to-pink-500/20 rounded-lg mb-4 animate-pulse"></div>
            <div className="h-16 bg-gradient-to-r from-pink-500/20 to-transparent rounded-lg mb-6 animate-pulse"></div>
            <div className="flex flex-wrap gap-2 mb-6">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="h-6 w-20 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full animate-pulse"
                ></div>
              ))}
            </div>
            <div className="flex gap-3">
              <div className="h-10 flex-1 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-lg animate-pulse"></div>
              <div className="h-10 flex-1 bg-gradient-to-r from-pink-500/20 to-cyan-500/20 rounded-lg animate-pulse"></div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </div>
);

// Loading Spinner Component
export const LoadingSpinner = ({ size = 40, color = 'cyan' }) => (
  <motion.div
    className={`flex items-center justify-center`}
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.3 }}
  >
    <div
      className={`rounded-full border-2 border-transparent border-t-${color}-400 border-r-${color}-400 animate-spin`}
      style={{ width: size, height: size }}
    ></div>
  </motion.div>
);

// Progressive Image Loader
export const ProgressiveImage = ({
  src,
  alt,
  className = '',
  placeholder = '/api/placeholder/400/400',
}) => {
  const [isLoaded, setIsLoaded] = React.useState(false);
  const [currentSrc, setCurrentSrc] = React.useState(placeholder);

  React.useEffect(() => {
    const img = new Image();
    img.src = src;
    img.onload = () => {
      setCurrentSrc(src);
      setIsLoaded(true);
    };
  }, [src]);

  return (
    <div className={`relative ${className}`}>
      {!isLoaded && (
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 animate-pulse rounded-lg"></div>
      )}
      <motion.img
        src={currentSrc}
        alt={alt}
        className={`w-full h-full object-cover transition-opacity duration-500 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        } ${className}`}
        initial={false}
        animate={{ opacity: isLoaded ? 1 : 0 }}
        transition={{ duration: 0.5 }}
      />
    </div>
  );
};

// Error Boundary for Component Loading
export class ComponentErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback?: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback?: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Component loading error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <div className="flex items-center justify-center p-8 text-center">
            <div className="neon-border rounded-lg p-6 max-w-md">
              <div className="neon-text-red text-2xl mb-2">⚠️</div>
              <h3 className="neon-text-white text-lg mb-2">Component Failed to Load</h3>
              <p className="neon-text-soft text-sm">
                There was an issue loading this section. Please refresh the page.
              </p>
            </div>
          </div>
        )
      );
    }

    return this.props.children;
  }
}

// Main loading wrapper component
export const LoadingWrapper: React.FC<{
  children: React.ReactNode;
  fallback?: React.ReactNode;
}> = ({ children, fallback }) => (
  <ComponentErrorBoundary>
    <Suspense
      fallback={
        fallback || (
          <div className="flex items-center justify-center min-h-64">
            <LoadingSpinner />
          </div>
        )
      }
    >
      {children}
    </Suspense>
  </ComponentErrorBoundary>
);

export default {
  BackgroundWarpTunnel,
  Projects,
  Skills,
  About,
  HeroSkeleton,
  SkillsSkeleton,
  ProjectsSkeleton,
  LoadingSpinner,
  ProgressiveImage,
  ComponentErrorBoundary,
  LoadingWrapper,
};