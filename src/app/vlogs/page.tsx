'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Video, Calendar, Clock, X } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';

interface Vlog {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  videoUrl: string;
  createdAt: string;
}

export default function BlogsPage() {
  const [vlogs, setBlogs] = useState<Vlog[]>([]);
  const [selectedVlog, setSelectedVlog] = useState<Vlog | null>(null);
  const [loading, setLoading] = useState(true);
  const [videoLoading, setVideoLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const res = await fetch('/api/vlogs');
      if (res.ok) {
        const data = await res.json();
        setBlogs(data || []);
      } else {
        throw new Error('Failed to fetch vlogs');
      }
    } catch (error) {
      console.error('Error fetching vlogs:', error);
      toast({
        title: 'Error',
        description: 'Failed to load vlogs. Please try again later.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleVlogClick = (vlog: Vlog) => {
    setSelectedVlog(vlog);
    setVideoLoading(true);
  };

  const handleVideoError = () => {
    setVideoLoading(false);
    toast({
      title: 'Video Error',
      description: 'Failed to load video. The video source may be invalid.',
      variant: 'destructive',
    });
  };

  const handleVideoLoad = () => {
    setVideoLoading(false);
  };

  const getVideoEmbedUrl = (url: string): string => {
    // Handle YouTube URLs
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
      let videoId = '';
      if (url.includes('watch?v=')) {
        videoId = url.split('watch?v=')[1].split('&')[0];
      } else if (url.includes('youtu.be/')) {
        videoId = url.split('youtu.be/')[1];
      } else if (url.includes('youtube.com/embed/')) {
        videoId = url.split('youtube.com/embed/')[1];
      }

      if (videoId) {
        return `https://www.youtube.com/embed/${videoId}`;
      }
    }

    // Handle Vimeo URLs
    if (url.includes('vimeo.com')) {
      const videoId = url.split('vimeo.com/')[1].split('?')[0];
      if (videoId) {
        return `https://player.vimeo.com/video/${videoId}`;
      }
    }

    // Return original URL for direct video files
    return url;
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-secondary/30 to-background overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="mb-8 flex justify-center">
              <div className="bg-gradient-to-br from-primary to-accent p-6 rounded-3xl shadow-premium-lg">
                <Video className="w-16 h-16 text-primary-foreground" />
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-gradient mb-6">
              Gem Blogs
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Learn about gemstones, jewelry care, and certification processes from our expert gemologists through engaging video content
            </p>
          </motion.div>
        </div>

        {/* Background Decorative Elements */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-[20%] left-[10%] w-64 h-64 md:w-96 md:h-96 bg-primary/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
          className="absolute bottom-[20%] right-[10%] w-64 h-64 md:w-80 md:h-80 bg-accent/10 rounded-full blur-3xl"
        />
      </section>

      {/* Premium Vlog Cards Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="flex justify-center items-center py-32">
              <div className="flex flex-col items-center gap-4">
                <Video className="w-12 h-12 text-primary animate-pulse" />
                <p className="text-muted-foreground">Loading vlogs...</p>
              </div>
            </div>
          ) : vlogs.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-32"
            >
              <Video className="w-20 h-20 text-muted-foreground mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-primary mb-4">
                No Blogs Yet
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Our expert gemologists are preparing exclusive video content. Check back soon for educational gemstone and jewelry care tutorials.
              </p>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {vlogs.map((vlog, index) => (
                <motion.div
                  key={vlog.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                  onClick={() => handleVlogClick(vlog)}
                  className="cursor-pointer group"
                >
                  <Card className="glass-card overflow-hidden rounded-3xl bg-white shadow-premium hover:shadow-premium-lg hover:scale-[1.02] transition-all duration-500 ease-out">
                    {/* Thumbnail - Large and Visually Dominant */}
                    <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-primary/5 to-accent/5">
                      <motion.img
                        src={vlog.thumbnail}
                        alt={vlog.title}
                        whileHover={{ scale: 1.15 }}
                        transition={{ duration: 0.5, ease: 'easeOut' }}
                        className="w-full h-full object-cover"
                        onError={() => console.error(`Failed to load thumbnail: ${vlog.thumbnail}`)}
                      />
                      
                      {/* Play Icon Overlay on Hover */}
                      <motion.div
                        initial={{ opacity: 0 }}
                        whileHover={{ opacity: 1 }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-0 bg-black/40 flex items-center justify-center"
                      >
                        <motion.div
                          whileHover={{ scale: 1.1 }}
                          transition={{ duration: 0.3 }}
                          className="bg-primary/90 rounded-full p-6 shadow-premium"
                        >
                          <Play className="w-12 h-12 text-primary-foreground fill-current" />
                        </motion.div>
                      </motion.div>
                    </div>

                    {/* Content - Premium Layout */}
                    <div className="p-6">
                      {/* Date Badge */}
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4 font-medium">
                        <Calendar className="w-4 h-4" />
                        <span>{formatDate(vlog.createdAt)}</span>
                      </div>

                      {/* Title */}
                      <motion.h3
                        whileHover={{ y: -2 }}
                        transition={{ duration: 0.3 }}
                        className="text-2xl font-bold text-primary mb-3 leading-tight tracking-tight"
                      >
                        {vlog.title}
                      </motion.h3>

                      {/* Description */}
                      <p className="text-base text-muted-foreground leading-relaxed line-clamp-2">
                        {vlog.description}
                      </p>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Video Modal */}
      <AnimatePresence>
        {selectedVlog && (
          <Dialog open={!!selectedVlog} onOpenChange={(open) => !open && setSelectedVlog(null)}>
            <DialogContent className="max-w-7xl w-[95vw] p-0 overflow-hidden bg-background border-primary/20 shadow-premium-xl">
              <div className="relative w-full">
                {/* Close Button */}
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  onClick={() => setSelectedVlog(null)}
                  className="absolute top-4 right-4 z-20 bg-black/60 hover:bg-black/80 backdrop-blur-sm text-white rounded-full p-3 transition-all duration-300 hover:scale-110"
                >
                  <X className="w-5 h-5" />
                </motion.button>

                {/* Video Container - 16:9 Aspect Ratio */}
                <div className="relative pt-[56.25%] bg-black w-full">
                  {/* 1-second Loader Animation Before Video Loads */}
                  {videoLoading && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1, scale: [1, 1.1, 1] }}
                      transition={{ duration: 1 }}
                      className="absolute inset-0 flex items-center justify-center bg-black/95 z-10"
                    >
                      <Video className="w-20 h-20 text-primary animate-pulse" />
                    </motion.div>
                  )}

                  <iframe
                    src={getVideoEmbedUrl(selectedVlog.videoUrl)}
                    className="absolute inset-0 w-full h-full"
                    allowFullScreen
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    onLoad={handleVideoLoad}
                    onError={handleVideoError}
                    title={selectedVlog.title}
                  />
                </div>

                {/* Video Info */}
                <div className="p-8 bg-background">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <DialogTitle className="text-3xl md:text-4xl font-bold text-gradient mb-4 text-left">
                      {selectedVlog.title}
                    </DialogTitle>
                    
                    {/* Upload Date */}
                    <div className="flex items-center gap-3 mb-6 text-muted-foreground">
                      <Calendar className="w-5 h-5" />
                      <Clock className="w-5 h-5" />
                      <span className="text-base font-medium">
                        Uploaded on {formatDate(selectedVlog.createdAt)}
                      </span>
                    </div>

                    <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                      {selectedVlog.description}
                    </p>
                  </motion.div>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </AnimatePresence>
    </div>
  );
}
