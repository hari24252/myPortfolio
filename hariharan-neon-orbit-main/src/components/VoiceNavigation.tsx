import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff, Navigation, Volume2, VolumeX } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

// Voice Navigation Hook
export const useVoiceNavigation = () => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [isSupported, setIsSupported] = useState(false);
  const [hasPermission, setHasPermission] = useState(false);
  const [feedback, setFeedback] = useState('');
  const recognitionRef = useRef<any>(null);

  // Voice commands mapping
  const voiceCommands = {
    // Navigation commands
    'home': { action: () => scrollToSection('home'), feedback: 'Going to Home' },
    'skills': { action: () => scrollToSection('skills'), feedback: 'Navigating to Skills' },
    'projects': { action: () => scrollToSection('projects'), feedback: 'Showing Projects' },
    'about': { action: () => scrollToSection('about'), feedback: 'Going to About' },
    'contact': { action: () => scrollToSection('contact'), feedback: 'Opening Contact' },
    
    // Action commands
    'resume': { action: () => downloadResume(), feedback: 'Downloading your resume' },
    'github': { action: () => openLink('https://github.com/hari24252'), feedback: 'Opening GitHub' },
    'email': { action: () => openLink('mailto:hariharan64847@gmail.com'), feedback: 'Opening email' },
    
    // Utility commands
    'stop': { action: () => stopListening(), feedback: 'Voice control stopped' },
    'help': { action: () => showHelp(), feedback: 'Available commands: home, skills, projects, about, contact, resume, github, email, stop, help' },
    
    // Scroll commands
    'scroll up': { action: () => window.scrollBy({ top: -300, behavior: 'smooth' }), feedback: 'Scrolling up' },
    'scroll down': { action: () => window.scrollBy({ top: 300, behavior: 'smooth' }), feedback: 'Scrolling down' },
    'top': { action: () => window.scrollTo({ top: 0, behavior: 'smooth' }), feedback: 'Going to top' },
    'bottom': { action: () => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }), feedback: 'Going to bottom' },
  };

  // Helper functions
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const downloadResume = () => {
    const link = document.createElement('a');
    link.href = '#';
    link.download = 'Hariharan_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const openLink = (url: string) => {
    window.open(url, '_blank');
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    setIsListening(false);
  };

  const showHelp = () => {
    // Will be shown in feedback
  };

  // Initialize speech recognition
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (SpeechRecognition) {
      setIsSupported(true);
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setIsListening(true);
        setFeedback('Listening... Speak now');
      };

      recognition.onresult = (event: any) => {
        let finalTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcript;
          }
        }

        if (finalTranscript) {
          setTranscript(finalTranscript);
          processVoiceCommand(finalTranscript.toLowerCase().trim());
        }
      };

      recognition.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        if (event.error === 'not-allowed') {
          setHasPermission(false);
          setFeedback('Microphone permission denied');
        } else {
          setFeedback(`Error: ${event.error}`);
        }
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
        setFeedback('Voice recognition ended');
      };

      recognitionRef.current = recognition;
    } else {
      setIsSupported(false);
      setFeedback('Voice recognition not supported in this browser');
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  // Process voice commands
  const processVoiceCommand = (command: string) => {
    let commandExecuted = false;
    
    // Check for exact matches first
    if (voiceCommands[command as keyof typeof voiceCommands]) {
      const { action, feedback: cmdFeedback } = voiceCommands[command as keyof typeof voiceCommands];
      action();
      setFeedback(cmdFeedback);
      commandExecuted = true;
    } else {
      // Check for partial matches
      for (const [key, { action, feedback: cmdFeedback }] of Object.entries(voiceCommands)) {
        if (command.includes(key)) {
          action();
          setFeedback(cmdFeedback);
          commandExecuted = true;
          break;
        }
      }
    }

    if (!commandExecuted) {
      setFeedback(`Command not recognized: "${command}". Say "help" for available commands.`);
    }

    // Clear feedback after 3 seconds
    setTimeout(() => setFeedback(''), 3000);
  };

  const startListening = async () => {
    if (!isSupported) {
      setFeedback('Voice recognition not supported');
      return;
    }

    try {
      // Request microphone permission
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach(track => track.stop()); // Stop immediately after permission
      setHasPermission(true);
      
      if (recognitionRef.current) {
        recognitionRef.current.start();
      }
    } catch (error) {
      setHasPermission(false);
      setFeedback('Microphone permission required for voice navigation');
    }
  };

  const toggleListening = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  return {
    isListening,
    transcript,
    isSupported,
    hasPermission,
    feedback,
    startListening,
    stopListening,
    toggleListening,
  };
};

// Voice Navigation Component
export const VoiceNavigation: React.FC<{
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
}> = ({ position = 'bottom-left' }) => {
  const {
    isListening,
    transcript,
    isSupported,
    hasPermission,
    feedback,
    toggleListening,
  } = useVoiceNavigation();

  const [showCommands, setShowCommands] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(true);

  const positionClasses = {
    'top-right': 'top-6 right-6',
    'top-left': 'top-6 left-6',
    'bottom-right': 'bottom-6 right-6',
    'bottom-left': 'bottom-6 left-6',
  };

  // Audio feedback for voice states
  const playAudioFeedback = (type: 'start' | 'stop' | 'error') => {
    if (!audioEnabled) return;

    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    switch (type) {
      case 'start':
        oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        break;
      case 'stop':
        oscillator.frequency.setValueAtTime(400, audioContext.currentTime);
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        break;
      case 'error':
        oscillator.frequency.setValueAtTime(200, audioContext.currentTime);
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        break;
    }

    oscillator.start();
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.5);
    oscillator.stop(audioContext.currentTime + 0.5);
  };

  useEffect(() => {
    if (isListening) {
      playAudioFeedback('start');
    } else if (feedback.includes('Error')) {
      playAudioFeedback('error');
    }
  }, [isListening, feedback]);

  if (!isSupported) {
    return null; // Don't show if not supported
  }

  return (
    <div className={`fixed z-50 ${positionClasses[position]} flex flex-col items-end gap-4`}>
      {/* Voice Feedback Card */}
      <AnimatePresence>
        {(feedback || transcript) && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="w-80"
          >
            <Card className="p-4 neon-border-blue bg-background/95 backdrop-blur-md">
              {feedback && (
                <div className="flex items-center gap-2 mb-2">
                  <div className={`w-2 h-2 rounded-full ${
                    feedback.includes('Error') ? 'bg-red-400' : 
                    feedback.includes('Listening') ? 'bg-green-400 animate-pulse' : 'bg-blue-400'
                  }`} />
                  <p className="text-sm font-medium neon-text-blue">{feedback}</p>
                </div>
              )}
              {transcript && (
                <div className="mt-2 p-2 bg-muted/50 rounded">
                  <p className="text-xs text-muted-foreground">You said:</p>
                  <p className="text-sm neon-text-soft">{transcript}</p>
                </div>
              )}
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Commands Help Card */}
      <AnimatePresence>
        {showCommands && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="w-80"
          >
            <Card className="p-4 neon-border-purple bg-background/95 backdrop-blur-md">
              <h4 className="font-semibold neon-text-purple mb-3">Voice Commands</h4>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <p className="font-medium neon-text-soft mb-1">Navigation:</p>
                  <ul className="space-y-1 neon-text-soft">
                    <li>"home"</li>
                    <li>"skills"</li>
                    <li>"projects"</li>
                    <li>"about"</li>
                    <li>"contact"</li>
                  </ul>
                </div>
                <div>
                  <p className="font-medium neon-text-soft mb-1">Actions:</p>
                  <ul className="space-y-1 neon-text-soft">
                    <li>"resume"</li>
                    <li>"github"</li>
                    <li>"email"</li>
                    <li>"scroll up/down"</li>
                    <li>"stop"</li>
                  </ul>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="w-full mt-3 text-xs"
                onClick={() => setShowCommands(false)}
              >
                Close
              </Button>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Control Buttons */}
      <div className="flex gap-2">
        {/* Audio Toggle */}
        <motion.button
          onClick={() => setAudioEnabled(!audioEnabled)}
          className={`w-10 h-10 rounded-full flex items-center justify-center ${
            audioEnabled 
              ? 'bg-green-500/20 text-green-400 border border-green-500/50' 
              : 'bg-red-500/20 text-red-400 border border-red-500/50'
          }`}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          title={audioEnabled ? 'Disable audio feedback' : 'Enable audio feedback'}
        >
          {audioEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
        </motion.button>

        {/* Help Button */}
        <motion.button
          onClick={() => setShowCommands(!showCommands)}
          className="w-10 h-10 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/50 flex items-center justify-center"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          title="Show voice commands"
        >
          <Navigation size={16} />
        </motion.button>

        {/* Main Voice Control Button */}
        <motion.button
          onClick={toggleListening}
          disabled={!hasPermission && !isListening}
          className={`w-14 h-14 rounded-full flex items-center justify-center relative ${
            isListening
              ? 'bg-red-500 text-white shadow-lg shadow-red-500/25'
              : hasPermission
              ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-blue-500/25'
              : 'bg-gray-500 text-gray-300 cursor-not-allowed'
          }`}
          whileHover={hasPermission ? { scale: 1.1 } : {}}
          whileTap={hasPermission ? { scale: 0.9 } : {}}
          animate={{
            scale: isListening ? [1, 1.1, 1] : 1,
          }}
          transition={{
            scale: {
              duration: 2,
              repeat: isListening ? Infinity : 0,
              ease: 'easeInOut',
            },
          }}
          title={isListening ? 'Stop listening' : 'Start voice navigation'}
        >
          {isListening ? <MicOff size={20} /> : <Mic size={20} />}
          
          {/* Pulsing ring effect when listening */}
          {isListening && (
            <motion.div
              className="absolute inset-0 border-2 border-red-400 rounded-full"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.7, 0, 0.7],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            />
          )}

          {/* Permission warning */}
          {!hasPermission && !isListening && (
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-400 rounded-full animate-pulse" />
          )}
        </motion.button>
      </div>
    </div>
  );
};

// Voice Activated Scroll Indicator
export const VoiceScrollIndicator: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [direction, setDirection] = useState<'up' | 'down'>('down');

  useEffect(() => {
    const handleScroll = () => {
      // This would be triggered by voice commands in a real implementation
      // For demo purposes, we'll simulate it with keyboard shortcuts
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: direction === 'down' ? -50 : 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: direction === 'down' ? -50 : 50 }}
          className="fixed left-1/2 transform -translate-x-1/2 z-40"
          style={{ top: direction === 'down' ? '20px' : 'auto', bottom: direction === 'up' ? '20px' : 'auto' }}
        >
          <div className="bg-background/90 backdrop-blur-md rounded-full px-4 py-2 border neon-border-blue shadow-lg">
            <div className="flex items-center gap-2 text-sm neon-text-blue">
              <motion.div
                animate={{ y: direction === 'down' ? [0, 5, 0] : [0, -5, 0] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                {direction === 'down' ? '↓' : '↑'}
              </motion.div>
              <span>Voice scrolling {direction}</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// Voice Welcome Message
export const VoiceWelcome: React.FC = () => {
  const [showWelcome, setShowWelcome] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowWelcome(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleDismiss = () => {
    setShowWelcome(false);
    // Store in localStorage to not show again
    localStorage.setItem('voiceWelcomeDismissed', 'true');
  };

  if (localStorage.getItem('voiceWelcomeDismissed') === 'true') {
    return null;
  }

  return (
    <AnimatePresence>
      {showWelcome && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          className="fixed bottom-20 left-1/2 transform -translate-x-1/2 z-50 w-80"
        >
          <Card className="p-4 neon-border-cyan bg-background/95 backdrop-blur-md">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                <Mic size={16} className="text-white" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold neon-text mb-2">Voice Navigation Available!</h4>
                <p className="text-sm neon-text-soft mb-3">
                  You can navigate this portfolio using voice commands. Click the microphone button and try saying "skills" or "projects".
                </p>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-500"
                    onClick={handleDismiss}
                  >
                    Got it!
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default {
  useVoiceNavigation,
  VoiceNavigation,
  VoiceScrollIndicator,
  VoiceWelcome,
};