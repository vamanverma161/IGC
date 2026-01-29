'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShieldCheck, X, Download, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';

interface Certificate {
  id: string;
  certificateNumber: string;
  imageUrl: string;
  createdAt: string;
}

export default function GemIdentificationPage() {
  const { toast } = useToast();
  const [certificateNumber, setCertificateNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [certificate, setCertificate] = useState<Certificate | null>(null);
  const [error, setError] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate 5-digit input
    if (!/^\d{5}$/.test(certificateNumber)) {
      toast({
        title: 'Invalid Certificate Number',
        description: 'Please enter a valid 5-digit certificate number',
        variant: 'destructive',
      });
      return;
    }

    setLoading(true);
    setError(false);
    setCertificate(null);

    // Simulate 1-second loading
    await new Promise(resolve => setTimeout(resolve, 1000));

    try {
      const res = await fetch(`/api/certificates/verify?number=${certificateNumber}`);
      const data = await res.json();

      if (res.ok && data) {
        setCertificate(data);
        toast({
          title: 'Certificate Verified!',
          description: `Certificate #${certificateNumber} is valid`,
        });
      } else {
        setError(true);
        toast({
          title: 'Certificate Not Found',
          description: 'The certificate number is invalid or does not exist',
          variant: 'destructive',
        });
      }
    } catch (error) {
      setError(true);
      toast({
        title: 'Error',
        description: 'An error occurred while verifying the certificate',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 5);
    setCertificateNumber(value);
    setError(false);
    setCertificate(null);
  };

  const handleReset = () => {
    setCertificateNumber('');
    setCertificate(null);
    setError(false);
  };

  return (
    <div className="pt-24 pb-16 min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-secondary/30 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="inline-block p-4 bg-primary/10 rounded-full mb-6"
            >
              <ShieldCheck className="w-12 h-12 text-primary" />
            </motion.div>
            <h1 className="text-5xl md:text-6xl font-bold text-gradient mb-6">
              Verify Certificate
            </h1>
            <p className="text-xl text-muted-foreground">
              Enter your 5-digit certificate number to verify authenticity
            </p>
          </motion.div>
        </div>
      </section>

      {/* Verification Form */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <Card className="glass-card p-8">
              <CardContent className="p-0">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-3">
                      Certificate Number (5 digits)
                    </label>
                    <div className="flex gap-3">
                      <div className="relative flex-grow">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <Input
                          type="text"
                          inputMode="numeric"
                          pattern="[0-9]*"
                          value={certificateNumber}
                          onChange={handleChange}
                          placeholder="12345"
                          maxLength={5}
                          disabled={loading}
                          className="pl-10 h-14 text-center text-2xl tracking-widest bg-secondary/50 border-primary/20 focus:border-primary/50 font-mono"
                        />
                      </div>
                      <Button
                        type="submit"
                        size="lg"
                        disabled={loading || certificateNumber.length !== 5}
                        className="h-14 px-8 bg-primary text-primary-foreground hover:bg-primary/90"
                      >
                        {loading ? (
                          <span className="flex items-center">
                            <span className="loader mr-2 w-5 h-5" />
                            Verifying...
                          </span>
                        ) : (
                          <>
                            Verify
                            <Search className="ml-2 w-4 h-4" />
                          </>
                        )}
                      </Button>
                    </div>
                    {certificateNumber.length > 0 && certificateNumber.length < 5 && (
                      <p className="text-sm text-muted-foreground mt-2">
                        Please enter a 5-digit certificate number
                      </p>
                    )}
                  </div>

                  {error && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="bg-destructive/10 border border-destructive/30 rounded-lg p-4 text-center"
                    >
                      <div className="flex items-center justify-center text-destructive">
                        <X className="w-5 h-5 mr-2" />
                        <span className="font-medium">Invalid Certificate</span>
                      </div>
                      <p className="text-sm text-destructive/80 mt-1">
                        The certificate number could not be found
                      </p>
                    </motion.div>
                  )}
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Certificate Display */}
      <AnimatePresence>
        {certificate && (
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
            className="py-10"
          >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl mx-auto">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="glass-card rounded-3xl overflow-hidden shadow-premium-lg"
                >
                  {/* Certificate Header */}
                  <div className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground p-6 text-center">
                    <h2 className="text-3xl font-bold">Certificate of Authenticity</h2>
                    <p className="text-primary-foreground/80 mt-2">
                      Certificate No: {certificate.certificateNumber}
                    </p>
                  </div>

                  {/* Certificate Image */}
                  <div className="p-8">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.4 }}
                      className="bg-white rounded-lg p-4 shadow-inner mb-6"
                    >
                      {certificate.imageUrl ? (
                        <img
                          src={certificate.imageUrl}
                          alt={`Certificate ${certificate.certificateNumber}`}
                          className="w-full h-auto"
                        />
                      ) : (
                        <div className="aspect-[3/2] bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                          <ShieldCheck className="w-32 h-32 text-primary/30" />
                        </div>
                      )}
                    </motion.div>

                    {/* Certificate Details */}
                    <div className="grid md:grid-cols-2 gap-4 mb-6">
                      <div className="glass-card p-4">
                        <p className="text-sm text-muted-foreground">Certificate Number</p>
                        <p className="text-2xl font-bold font-mono">{certificate.certificateNumber}</p>
                      </div>
                      <div className="glass-card p-4">
                        <p className="text-sm text-muted-foreground">Issue Date</p>
                        <p className="text-lg font-semibold">
                          {new Date(certificate.createdAt).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          })}
                        </p>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-4 justify-center">
                      <Button
                        onClick={() => window.open(certificate.imageUrl, '_blank')}
                        className="bg-primary text-primary-foreground hover:bg-primary/90"
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                      <Button variant="outline" onClick={handleReset} className="border-primary/30 hover:bg-primary/5">
                        Verify Another
                      </Button>
                    </div>
                  </div>

                  {/* Certificate Footer */}
                  <div className="bg-secondary/50 p-4 text-center text-sm text-muted-foreground">
                    This certificate is valid and can be verified at gemcertify.com
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Info Section */}
      {!certificate && !loading && (
        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-6">
              {[
                {
                  icon: ShieldCheck,
                  title: 'Secure Verification',
                  description: 'Our certificates use advanced security features',
                },
                {
                  icon: Search,
                  title: 'Instant Results',
                  description: 'Get verification results in seconds',
                },
                {
                  icon: ExternalLink,
                  title: '24/7 Access',
                  description: 'Verify certificates anytime, anywhere',
                },
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="glass-card text-center p-6 h-full">
                    <CardContent className="p-0">
                      <feature.icon className="w-10 h-10 text-primary mx-auto mb-4" />
                      <h3 className="font-bold mb-2">{feature.title}</h3>
                      <p className="text-sm text-muted-foreground">{feature.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
