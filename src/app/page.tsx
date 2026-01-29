'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import Script from 'next/script';
import {
  ShieldCheck,
  Lock,
  Award,
  ChevronDown,
  Play,
  ArrowRight,
  Sparkles,
  Gem,
  Star,
  CheckCircle2,
  Video,
  Clock,
  Loader2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';

const services = [
  { title: 'Diamond Certification', description: 'Professional diamond grading and certification', icon: Sparkles },
  { title: 'Gemstone Identification', description: 'Accurate identification of all precious stones', icon: Gem },
  { title: 'Color Grading', description: 'Expert color analysis and certification', icon: Star },
  { title: 'Custom Reports', description: 'Tailored certification for unique gems', icon: Award },
];

const trustBadges = [
  { icon: ShieldCheck, text: 'Certified' },
  { icon: Lock, text: 'Secure' },
  { icon: CheckCircle2, text: 'Authentic' },
];

const featuredGems = [
  {
    name: 'Diamond',
    image: '/gemstones/diamond.jpg',
    tagline: 'The Ultimate Symbol of Purity',
  },
  {
    name: 'Ruby',
    image: '/gemstones/ruby.jpg',
    tagline: 'Passion in Every Facet',
  },
  {
    name: 'Emerald',
    image: '/gemstones/emerald.jpg',
    tagline: 'Nature\'s Finest Green',
  },
  {
    name: 'Sapphire',
    image: '/gemstones/sapphire.jpg',
    tagline: 'Royal Blue Elegance',
  },
  {
    name: 'Pearl',
    image: '/gemstones/pearl.jpg',
    tagline: 'Timeless Lustrous Beauty',
  },
  {
    name: 'Topaz',
    image: '/gemstones/topaz.jpg',
    tagline: 'Warm Golden Radiance',
  },
];

interface Vlog {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  videoUrl: string;
  createdAt: string;
}

export default function Home() {
  const [latestBlogs, setLatestBlogs] = useState<Vlog[]>([]);
  const [selectedVlog, setSelectedVlog] = useState<Vlog | null>(null);
  const [videoLoading, setVideoLoading] = useState(false);
  const [vlogsLoading, setBlogsLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    fetchLatestBlogs();
  }, []);

  const fetchLatestBlogs = async () => {
    setBlogsLoading(true);
    try {
      const res = await fetch('/api/vlogs');
      if (res.ok) {
        const data = await res.json();
        setLatestBlogs(data.slice(0, 3)); // Show only first 3 vlogs
      } else {
        throw new Error('Failed to fetch vlogs');
      }
    } catch (error) {
      console.error('Error fetching vlogs:', error);
      toast({
        title: 'Error',
        description: 'Failed to load vlogs',
        variant: 'destructive',
      });
    } finally {
      setBlogsLoading(false);
    }
  };

  const handleVlogClick = (vlog: Vlog) => {
    setSelectedVlog(vlog);
    setVideoLoading(true);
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
  const scrollToContent = () => {
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen">
      <Script
        src="https://elfsightcdn.com/platform.js"
        strategy="afterInteractive"
        async
      />
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-secondary/30 to-background">
        {/* Animated Background Elements */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [90, 0, 90],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl"
        />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="inline-block p-6 bg-primary/10 rounded-full mb-6"
            >
              <Gem className="w-16 h-16 text-primary" />
            </motion.div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold text-gradient mb-6"
          >
            Trusted Gem Identification & Diamond Grading Lab
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto"
          >
           ISO certified / EGAC Accredited / Expert Gemologist & Graders
          </motion.p>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap justify-center gap-4 mb-10"
          >
            {trustBadges.map((badge, index) => (
              <Card key={index} className="glass-card px-6 py-3">
                <CardContent className="flex items-center gap-2 p-0">
                  <badge.icon className="w-5 h-5 text-primary" />
                  <span className="font-medium">{badge.text}</span>
                </CardContent>
              </Card>
            ))}
          </motion.div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <Link href="/gem-identification">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6 animate-pulse-glow"
              >
                Verify Certificate
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          onClick={scrollToContent}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronDown className="w-8 h-8 text-primary" />
          </motion.div>
        </motion.button>
      </section>

      {/* Services Preview Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
              Our Services
            </h2>
            <p className="text-xl text-muted-foreground">
              Comprehensive gem certification services
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Card className="glass-card h-full p-6 cursor-pointer transition-all duration-300 hover:shadow-premium-lg">
                  <CardContent className="p-0">
                    <div className="bg-primary/10 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                      <service.icon className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                    <p className="text-muted-foreground">{service.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mt-12"
          >
            <Link href="/services">
              <Button variant="outline" className="border-primary/30 hover:bg-primary/5">
                View All Services
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Gem Types */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-4">
              Featured Gemstones
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover our certified collection of precious gemstones
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredGems.map((gem, index) => (
              <motion.div
                key={gem.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <div className="glass-card overflow-hidden rounded-3xl bg-white shadow-premium hover:shadow-premium-lg hover:translate-y-[-8px] transition-all duration-500 ease-out">
                  {/* Image Container - Large and Visually Dominant */}
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <motion.img
                      src={gem.image}
                      alt={gem.name}
                      whileHover={{ scale: 1.12 }}
                      transition={{ duration: 0.6, ease: 'easeOut' }}
                      className="w-full h-full object-cover"
                    />
                    {/* Subtle Elevation Effect - Bottom Shadow */}
                    <motion.div
                      initial={{ opacity: 0.6 }}
                      whileHover={{ opacity: 0 }}
                      transition={{ duration: 0.4 }}
                      className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-black/10"
                    />
                  </div>

                  {/* Content - Clean and Elegant */}
                  <div className="p-8">
                    <motion.div
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.3 }}
                    >
                      <h3 className="text-3xl font-bold text-primary mb-3 tracking-tight">
                        {gem.name}
                      </h3>
                      {gem.tagline && (
                        <p className="text-base text-muted-foreground leading-relaxed font-light">
                          {gem.tagline}
                        </p>
                      )}
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Google Reviews Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
              Google Reviews
            </h2>
            <p className="text-xl text-muted-foreground">
              See what our customers are saying about us
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="elfsight-app-c9d7b2ec-d546-4af3-bca6-04f5d5a1f05c" data-elfsight-app-lazy />
          </motion.div>
        </div>
      </section>

      {/* Latest Blogs Preview */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
              Latest Blogs
            </h2>
            <p className="text-xl text-muted-foreground">
              Learn about gems from our experts
            </p>
          </motion.div>

          {/* Loading State */}
          {vlogsLoading && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map((index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <Card className="glass-card overflow-hidden h-full">
                    <div className="relative h-48 bg-gradient-to-br from-primary/20 to-accent/20 animate-pulse flex items-center justify-center">
                      <Loader2 className="w-12 h-12 text-primary animate-spin" />
                    </div>
                    <CardContent className="p-4">
                      <div className="h-6 bg-primary/10 rounded animate-pulse mb-3"></div>
                      <div className="h-4 bg-primary/5 rounded animate-pulse"></div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}

          {/* Empty State */}
          {!vlogsLoading && latestBlogs.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center py-16"
            >
              <div className="glass-card max-w-md mx-auto p-8">
                <Video className="w-16 h-16 text-primary mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-primary mb-2">
                  No Blogs Uploaded Yet
                </h3>
                <p className="text-muted-foreground">
                  Check back later for educational videos about gem certification and jewelry.
                </p>
              </div>
            </motion.div>
          )}

          {/* Blogs Grid */}
          {!vlogsLoading && latestBlogs.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {latestBlogs.map((vlog, index) => (
                <motion.div
                  key={vlog.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  onClick={() => handleVlogClick(vlog)}
                  className="cursor-pointer"
                >
                  <Card className="glass-card overflow-hidden h-full transition-all duration-300 hover:shadow-premium-lg">
                    <div className="relative h-48 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center overflow-hidden">
                      {vlog.thumbnail ? (
                        <img
                          src={vlog.thumbnail}
                          alt={vlog.title}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.style.display = 'none';
                          }}
                        />
                      ) : (
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                          <Play className="w-12 h-12 text-primary" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-black/0 hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                        <motion.div
                          initial={{ scale: 1 }}
                          whileHover={{ scale: 1.1 }}
                          className="bg-primary text-primary-foreground rounded-full p-3"
                        >
                          <Play className="w-6 h-6" fill="currentColor" />
                        </motion.div>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-bold text-lg mb-2 line-clamp-2 text-foreground hover:text-primary transition-colors duration-300">
                        {vlog.title}
                      </h3>
                      {vlog.description && (
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {vlog.description}
                        </p>
                      )}
                      <div className="flex items-center gap-2 mt-3 text-xs text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        {new Date(vlog.createdAt).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mt-12"
          >
            <Link href="/vlogs">
              <Button variant="outline" className="border-primary/30 hover:bg-primary/5">
                View All Blogs
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Video Modal */}
      <Dialog open={!!selectedVlog} onOpenChange={() => setSelectedVlog(null)}>
        <DialogContent className="max-w-4xl w-full">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-primary">
              {selectedVlog?.title}
            </DialogTitle>
          </DialogHeader>
          <div className="aspect-video bg-black rounded-lg overflow-hidden">
            {videoLoading && (
              <div className="w-full h-full flex items-center justify-center">
                <Loader2 className="w-12 h-12 text-white animate-spin" />
              </div>
            )}
            {selectedVlog && (
              <iframe
                src={getVideoEmbedUrl(selectedVlog.videoUrl)}
                title={selectedVlog.title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                onLoad={() => setVideoLoading(false)}
              />
            )}
          </div>
          {selectedVlog?.description && (
            <div className="mt-4 p-4 bg-secondary/20 rounded-lg">
              <p className="text-muted-foreground">{selectedVlog.description}</p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
