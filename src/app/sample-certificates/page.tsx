'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Image as ImageIcon, X, ChevronLeft, ChevronRight, Calendar, Award } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';

interface SampleCertificate {
  id: string;
  title: string;
  description: string | null;
  imageUrl: string;
  order: number;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export default function SampleCertificatesPage() {
  const [certificates, setCertificates] = useState<SampleCertificate[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCertificate, setSelectedCertificate] = useState<SampleCertificate | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const { toast } = useToast();

  useEffect(() => {
    fetchCertificates();
  }, []);

  const fetchCertificates = async () => {
    try {
      const response = await fetch('/api/sample-certificates?active=true');
      if (!response.ok) throw new Error('Failed to fetch certificates');
      const data = await response.json();
      setCertificates(data);
    } catch (error) {
      console.error('Error fetching sample certificates:', error);
      toast({
        title: 'Error',
        description: 'Failed to load sample certificates. Please try again later.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const openLightbox = (certificate: SampleCertificate) => {
    const index = certificates.findIndex((c) => c.id === certificate.id);
    setCurrentIndex(index);
    setSelectedCertificate(certificate);
  };

  const navigatePrevious = () => {
    const newIndex = currentIndex > 0 ? currentIndex - 1 : certificates.length - 1;
    setCurrentIndex(newIndex);
    setSelectedCertificate(certificates[newIndex]);
  };

  const navigateNext = () => {
    const newIndex = currentIndex < certificates.length - 1 ? currentIndex + 1 : 0;
    setCurrentIndex(newIndex);
    setSelectedCertificate(certificates[newIndex]);
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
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
                <Award className="w-16 h-16 text-primary-foreground" />
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-gradient mb-6">
              Sample Certificates
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Explore our premium gemstone certificates and see the quality and professionalism of our certification process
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

      {/* Premium Certificate Cards Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="flex justify-center items-center py-32">
              <div className="flex flex-col items-center gap-4">
                <Award className="w-12 h-12 text-primary animate-pulse" />
                <p className="text-muted-foreground">Loading certificates...</p>
              </div>
            </div>
          ) : certificates.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-32"
            >
              <ImageIcon className="w-20 h-20 text-muted-foreground mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-primary mb-4">
                No Sample Certificates Yet
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Sample certificates will be added soon. Check back later to see our premium gemstone certificates.
              </p>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {certificates.map((certificate, index) => (
                <motion.div
                  key={certificate.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                  onClick={() => openLightbox(certificate)}
                  className="cursor-pointer group"
                >
                  <Card className="glass-card overflow-hidden rounded-3xl bg-white shadow-premium hover:shadow-premium-lg hover:scale-[1.02] transition-all duration-500 ease-out">
                    {/* Certificate Image - Large and Visually Dominant */}
                    <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-primary/5 to-accent/5">
                      <motion.img
                        src={certificate.imageUrl}
                        alt={certificate.title}
                        whileHover={{ scale: 1.15 }}
                        transition={{ duration: 0.5, ease: 'easeOut' }}
                        className="w-full h-full object-cover"
                        onError={() => console.error(`Failed to load image: ${certificate.imageUrl}`)}
                      />

                      {/* Hover Overlay */}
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
                          <ImageIcon className="w-12 h-12 text-primary-foreground fill-current" />
                        </motion.div>
                      </motion.div>
                    </div>

                    {/* Content - Premium Layout */}
                    <div className="p-6">
                      {/* Date Badge */}
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4 font-medium">
                        <Calendar className="w-4 h-4" />
                        <span>{formatDate(certificate.createdAt)}</span>
                      </div>

                      {/* Title */}
                      <motion.h3
                        whileHover={{ y: -2 }}
                        transition={{ duration: 0.3 }}
                        className="text-2xl font-bold text-primary mb-3 leading-tight tracking-tight"
                      >
                        {certificate.title}
                      </motion.h3>

                      {/* Description */}
                      <p className="text-base text-muted-foreground leading-relaxed line-clamp-2">
                        {certificate.description}
                      </p>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Certificate Modal */}
      <AnimatePresence>
        {selectedCertificate && (
          <Dialog open={!!selectedCertificate} onOpenChange={(open) => !open && setSelectedCertificate(null)}>
            <DialogContent className="max-w-7xl w-[95vw] p-0 overflow-hidden bg-background border-primary/20 shadow-premium-xl">
              <div className="relative w-full">
                {/* Navigation Buttons */}
                {certificates.length > 1 && (
                  <>
                    <motion.button
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        navigatePrevious();
                      }}
                      className="absolute left-4 md:left-6 z-20 bg-black/60 hover:bg-black/80 backdrop-blur-sm text-white rounded-full p-3 md:p-4 transition-all duration-300 hover:scale-110"
                    >
                      <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
                    </motion.button>

                    <motion.button
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        navigateNext();
                      }}
                      className="absolute right-4 md:right-6 z-20 bg-black/60 hover:bg-black/80 backdrop-blur-sm text-white rounded-full p-3 md:p-4 transition-all duration-300 hover:scale-110"
                    >
                      <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
                    </motion.button>
                  </>
                )}

                {/* Close Button */}
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  onClick={() => setSelectedCertificate(null)}
                  className="absolute top-4 right-4 z-20 bg-black/60 hover:bg-black/80 backdrop-blur-sm text-white rounded-full p-3 transition-all duration-300 hover:scale-110"
                >
                  <X className="w-5 h-5 md:w-6 md:h-6" />
                </motion.button>

                {/* Image Container - Large Display */}
                <div className="bg-gradient-to-br from-secondary/30 to-background p-8 md:p-12">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="max-w-5xl mx-auto"
                  >
                    <div className="bg-white rounded-3xl overflow-hidden shadow-premium-lg">
                      <img
                        src={selectedCertificate.imageUrl}
                        alt={selectedCertificate.title}
                        className="w-full h-auto"
                      />
                    </div>
                  </motion.div>
                </div>

                {/* Certificate Info */}
                <div className="p-8 bg-background">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <DialogTitle className="text-3xl md:text-4xl font-bold text-gradient mb-4 text-left">
                      {selectedCertificate.title}
                    </DialogTitle>

                    {/* Upload Date */}
                    <div className="flex items-center gap-3 mb-6 text-muted-foreground">
                      <Calendar className="w-5 h-5" />
                      <span className="text-base font-medium">
                        Created on {formatDate(selectedCertificate.createdAt)}
                      </span>
                    </div>

                    <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                      {selectedCertificate.description || 'No description available for this certificate.'}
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
