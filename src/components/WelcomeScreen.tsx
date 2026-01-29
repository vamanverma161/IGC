'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Gem, Sparkles } from 'lucide-react';

interface WelcomeScreenData {
  id: string;
  title: string;
  bannerImage: string;
  activeStatus: boolean;
}

export default function WelcomeScreen() {
  const [welcomeScreen, setWelcomeScreen] = useState<WelcomeScreenData | null>(null);
  const [loading, setLoading] = useState(true);
  const [hidden, setHidden] = useState(true);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    const checkWelcomeScreen = async () => {
      try {
        const res = await fetch('/api/welcome-screen/active');
        if (res.ok) {
          const data = await res.json();
          if (data.active) {
            setWelcomeScreen(data);
            setHidden(false);
            document.body.style.overflow = 'hidden';
          }
        }
      } catch (error) {
        console.error('Error fetching welcome screen:', error);
      } finally {
        setLoading(false);
      }
    };

    checkWelcomeScreen();
  }, []);

  const handleEnter = () => {
    setHidden(true);
    document.body.style.overflow = '';
  };

  if (loading || hidden || !welcomeScreen) {
    return null;
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{
          opacity: 0,
          transition: { duration: 0.5 }
        }}
        className="fixed inset-0 z-[60] bg-background overflow-hidden"
      >
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Floating Gradient Orbs */}
          <motion.div
            animate={{
              x: [0, 50, 0],
              y: [0, -30, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute top-[20%] left-[20%] w-64 h-64 md:w-96 md:h-96 bg-primary/10 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              x: [0, -50, 0],
              y: [0, 30, 0],
              scale: [1.2, 1, 1.2],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 1,
            }}
            className="absolute bottom-[20%] right-[20%] w-64 h-64 md:w-80 md:h-80 bg-accent/10 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.1, 0.2, 0.1],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 0.5,
            }}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-primary/5 to-accent/5 rounded-full blur-3xl"
          />
        </div>

        {/* Banner Image with Fade In */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/70 to-background" />
          {welcomeScreen.bannerImage && (
            <motion.img
              src={welcomeScreen.bannerImage}
              alt={welcomeScreen.title}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{
                opacity: imageLoaded ? 0.4 : 0,
                scale: imageLoaded ? 1 : 1.1,
              }}
              transition={{ duration: 1 }}
              onLoad={() => setImageLoaded(true)}
              className="w-full h-full object-cover"
            />
          )}
        </div>

        {/* Sparkle Effects */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.5,
                ease: 'easeInOut',
              }}
              style={{
                top: `${20 + Math.random() * 60}%`,
                left: `${20 + Math.random() * 60}%`,
              }}
              className="absolute"
            >
              <Sparkles className="w-8 h-8 text-accent/60" />
            </motion.div>
          ))}
        </div>

        {/* Content Container */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
          {/* Animated Logo */}
          <motion.div
            initial={{ scale: 0, rotate: -180, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{
              duration: 1,
              ease: 'easeOut',
              delay: 0.2,
            }}
            className="mb-8"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="w-20 h-20 md:w-24 md:h-24 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center shadow-premium-lg"
            >
              <Gem className="w-10 h-10 md:w-12 md:h-12 text-primary-foreground" />
            </motion.div>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.5,
              ease: 'easeOut',
            }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gradient mb-6 text-center"
          >
            {welcomeScreen.title}
          </motion.h1>

          {/* Animated Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.7,
              ease: 'easeOut',
            }}
            className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-12 text-center max-w-2xl"
          >
            Welcome to the world of premium gemstone certification
          </motion.p>

          {/* Enter Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.9,
              ease: 'easeOut',
            }}
          >
            <Button
              size="lg"
              onClick={handleEnter}
              className="bg-gradient-to-r from-primary to-accent text-primary-foreground hover:opacity-90 text-lg px-8 sm:px-12 py-6 sm:py-7 shadow-premium-lg animate-pulse-glow transition-all duration-300 hover:scale-105"
            >
              <motion.span
                animate={{
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="font-semibold tracking-wider"
              >
                ENTER WEBSITE
              </motion.span>
            </Button>
          </motion.div>

          {/* Decorative Dots */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="absolute bottom-12 left-1/2 transform -translate-x-1/2 flex gap-2"
          >
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.3, 1, 0.3],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.3,
                  ease: 'easeInOut',
                }}
                className="w-2 h-2 bg-primary rounded-full"
              />
            ))}
          </motion.div>
        </div>

        {/* Progress Line */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
          className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-primary via-accent to-primary"
        />
      </motion.div>
    </AnimatePresence>
  );
}
