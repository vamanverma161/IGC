'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';

interface PopupData {
  id: string;
  title: string;
  message: string;
  imageUrl?: string;
  active: boolean;
}

export default function Popup() {
  const [popup, setPopup] = useState<PopupData | null>(null);
  const [loading, setLoading] = useState(true);
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    const fetchPopup = async () => {
      try {
        const res = await fetch('/api/popup/active');
        if (res.ok) {
          const data = await res.json();
          if (data.active) {
            setPopup(data);
            // Auto close after 10 seconds
            setTimeout(() => {
              setClosed(true);
            }, 10000);
          }
        }
      } catch (error) {
        console.error('Error fetching popup:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPopup();
  }, []);

  const handleClose = () => {
    setClosed(true);
  };

  if (loading || closed || !popup || !popup.active) {
    return null;
  }

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[55] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ duration: 0.4 }}
          className="relative w-full max-w-lg bg-card rounded-2xl shadow-premium-lg overflow-hidden"
        >
          {/* Close Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={handleClose}
            className="absolute top-4 right-4 z-10 hover:bg-destructive/20"
          >
            <X className="w-5 h-5" />
          </Button>

          {/* Image */}
          {popup.imageUrl && (
            <div className="relative h-48 overflow-hidden">
              <img
                src={popup.imageUrl}
                alt={popup.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
            </div>
          )}

          {/* Content */}
          <div className="p-6 pt-4">
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="text-2xl font-bold text-primary mb-3"
            >
              {popup.title}
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="text-muted-foreground mb-6"
            >
              {popup.message}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.4 }}
              className="flex gap-3"
            >
              <Button
                onClick={handleClose}
                className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Explore Now
              </Button>
              <Button
                variant="outline"
                onClick={handleClose}
                className="flex-1 border-primary/30 hover:bg-primary/5"
              >
                Close
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
