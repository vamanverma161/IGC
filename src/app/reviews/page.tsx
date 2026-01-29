'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, MessageCircle, Send, User, CheckCircle2 } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

interface Review {
  id: string;
  name: string;
  rating: number;
  message: string;
  approved: boolean;
  createdAt: string;
  updatedAt: string;
}

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    message: '',
  });

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const response = await fetch('/api/reviews');
      if (!response.ok) throw new Error('Failed to fetch reviews');
      const data = await response.json();
      setReviews(data);
    } catch (error) {
      console.error('Error fetching reviews:', error);
      toast({
        title: 'Error',
        description: 'Failed to load reviews. Please try again later.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (rating === 0) {
      toast({
        title: 'Rating Required',
        description: 'Please select a star rating before submitting.',
        variant: 'destructive',
      });
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          rating,
          message: formData.message,
        }),
      });

      if (!response.ok) throw new Error('Failed to submit review');

      toast({
        title: 'Review Submitted!',
        description: 'Thank you for your feedback. Your review will be visible after approval.',
      });

      // Reset form
      setFormData({ name: '', message: '' });
      setRating(0);
    } catch (error) {
      console.error('Error submitting review:', error);
      toast({
        title: 'Error',
        description: 'Failed to submit review. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const renderStars = (currentRating: number, interactive = false) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-6 h-6 transition-colors ${
              star <= currentRating
                ? 'fill-current text-yellow-500'
                : interactive
                ? 'text-gray-300 hover:text-yellow-400'
                : 'text-gray-300'
            }`}
            onMouseEnter={interactive ? () => setHoveredRating(star) : undefined}
            onMouseLeave={interactive ? () => setHoveredRating(0) : undefined}
            onClick={interactive ? () => setRating(star) : undefined}
          />
        ))}
      </div>
    );
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  // Calculate average rating
  const averageRating =
    reviews.length > 0
      ? (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1)
      : 0;

  const ratingDistribution = [5, 4, 3, 2, 1].map(
    (rating) => ({
      rating,
      count: reviews.filter((r) => r.rating === rating).length,
    })
  );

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
                <MessageCircle className="w-16 h-16 text-primary-foreground" />
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-gradient mb-6">
              Customer Reviews
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              See what our valued clients say about our professional gemstone certification services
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

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Review Submission Form */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <Card className="glass-card p-8 rounded-3xl shadow-premium sticky top-8">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                  >
                    <h2 className="text-3xl font-bold text-gradient mb-6">
                      Share Your Experience
                    </h2>
                    <p className="text-muted-foreground mb-8">
                      Your feedback helps us improve our gemstone certification services.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Your Name *
                        </label>
                        <Input
                          type="text"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          required
                          placeholder="Enter your name"
                          className="bg-secondary/50 border-primary/20 focus:border-primary/50"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-3">
                          Rating *
                        </label>
                        <div className="flex items-center gap-2">
                          {renderStars(hoveredRating || rating, true)}
                          <span className="text-sm text-muted-foreground ml-2">
                            {hoveredRating || rating > 0 ? `${hoveredRating || rating} stars` : 'Select rating'}
                          </span>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Your Review *
                        </label>
                        <Textarea
                          value={formData.message}
                          onChange={(e) =>
                            setFormData({ ...formData, message: e.target.value })
                          }
                          required
                          rows={5}
                          placeholder="Share your experience with our services..."
                          className="bg-secondary/50 border-primary/20 focus:border-primary/50"
                        />
                      </div>

                      <Button
                        type="submit"
                        size="lg"
                        disabled={submitting}
                        className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                      >
                        {submitting ? (
                          <span className="flex items-center">
                            <div className="loader mr-2 w-5 h-5" />
                            Submitting...
                          </span>
                        ) : (
                          <span className="flex items-center">
                            Submit Review <Send className="ml-2 w-4 h-4" />
                          </span>
                        )}
                      </Button>
                    </form>

                    <p className="text-xs text-muted-foreground mt-6 text-center">
                      * Your review will be visible after admin approval.
                    </p>
                  </motion.div>
                </Card>
              </motion.div>
            </div>

            {/* Reviews Display */}
            <div className="lg:col-span-2">
              {loading ? (
                <div className="flex justify-center items-center py-32">
                  <div className="flex flex-col items-center gap-4">
                    <MessageCircle className="w-12 h-12 text-primary animate-pulse" />
                    <p className="text-muted-foreground">Loading reviews...</p>
                  </div>
                </div>
              ) : reviews.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-32"
                >
                  <MessageCircle className="w-20 h-20 text-muted-foreground mx-auto mb-6" />
                  <h2 className="text-3xl font-bold text-primary mb-4">
                    No Reviews Yet
                  </h2>
                  <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                    Be the first to share your experience with our gemstone certification services!
                  </p>
                </motion.div>
              ) : (
                <div className="space-y-6">
                  {/* Rating Summary Card */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-card p-8 rounded-3xl shadow-premium mb-8"
                  >
                    <div className="flex items-center gap-8">
                      <div className="text-center">
                        <div className="text-5xl md:text-6xl font-bold text-gradient mb-2">
                          {averageRating}
                        </div>
                        <div className="flex items-center justify-center gap-1 mb-2">
                          {renderStars(Math.round(averageRating))}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {reviews.length} {reviews.length === 1 ? 'review' : 'reviews'}
                        </p>
                      </div>

                      <div className="flex-1 space-y-2">
                        {ratingDistribution.map((item) => (
                          <div key={item.rating} className="flex items-center gap-3">
                            <span className="text-sm font-medium w-6 text-right">
                              {item.rating}
                            </span>
                            <div className="flex-1 h-3 bg-muted rounded-full overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{
                                  width: `${(item.count / reviews.length) * 100}%`,
                                }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                              />
                            </div>
                            <span className="text-sm text-muted-foreground w-8">
                              {item.count}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>

                  {/* Individual Reviews */}
                  {reviews.map((review, index) => (
                    <motion.div
                      key={review.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                    >
                      <Card className="glass-card p-8 rounded-3xl shadow-premium hover:shadow-premium-lg transition-shadow duration-500">
                        <div className="flex items-start gap-6">
                          <div className="flex-shrink-0">
                            <div className="w-14 h-14 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center shadow-lg">
                              <User className="w-7 h-7 text-primary-foreground" />
                            </div>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-3">
                              <h3 className="text-xl font-bold text-primary">
                                {review.name}
                              </h3>
                              <span className="text-sm text-muted-foreground">
                                {formatDate(review.createdAt)}
                              </span>
                            </div>
                            <div className="mb-4">
                              {renderStars(review.rating)}
                            </div>
                            <p className="text-base text-muted-foreground leading-relaxed">
                              {review.message}
                            </p>
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <div className="grid md:grid-cols-3 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-center"
              >
                <div className="bg-gradient-to-br from-primary to-accent w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-premium-lg">
                  <CheckCircle2 className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-2">
                  Verified Reviews
                </h3>
                <p className="text-muted-foreground">
                  All reviews are moderated and approved by our team
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-center"
              >
                <div className="bg-gradient-to-br from-primary to-accent w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-premium-lg">
                  <Star className="w-8 h-8 text-primary-foreground fill-current" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-2">
                  Authentic Feedback
                </h3>
                <p className="text-muted-foreground">
                  Genuine experiences from real gemstone certification clients
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-center"
              >
                <div className="bg-gradient-to-br from-primary to-accent w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-premium-lg">
                  <MessageCircle className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-2">
                  Trusted Service
                </h3>
                <p className="text-muted-foreground">
                  Professional certification you can rely on
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
