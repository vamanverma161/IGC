'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, Plus, Edit, Trash2, Check, X, MessageSquare } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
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

export default function ReviewsManagementPage() {
  const { toast } = useToast();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingReview, setEditingReview] = useState<Review | null>(null);
  const [deleteReview, setDeleteReview] = useState<Review | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    rating: 5,
    message: '',
    approved: false,
  });

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const response = await fetch('/api/admin/reviews');
      if (!response.ok) throw new Error('Failed to fetch reviews');
      const data = await response.json();
      setReviews(data);
    } catch (error) {
      console.error('Error fetching reviews:', error);
      toast({
        title: 'Error',
        description: 'Failed to load reviews',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const url = editingReview
        ? `/api/admin/reviews/${editingReview.id}`
        : '/api/admin/reviews';

      const method = editingReview ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to save review');
      }

      toast({
        title: editingReview ? 'Review Updated!' : 'Review Created!',
        description: editingReview
          ? 'The review has been updated successfully.'
          : 'The review has been created successfully.',
      });

      setIsDialogOpen(false);
      setEditingReview(null);
      setFormData({ name: '', rating: 5, message: '', approved: false });
      fetchReviews();
    } catch (error: any) {
      console.error('Error saving review:', error);
      toast({
        title: 'Error',
        description: error.message || 'Failed to save review',
        variant: 'destructive',
      });
    }
  };

  const handleEdit = (review: Review) => {
    setEditingReview(review);
    setFormData({
      name: review.name,
      rating: review.rating,
      message: review.message,
      approved: review.approved,
    });
    setIsDialogOpen(true);
  };

  const handleDelete = async () => {
    if (!deleteReview) return;

    try {
      const response = await fetch(`/api/admin/reviews/${deleteReview.id}`, {
        method: 'DELETE',
      });

      if (!response.ok) throw new Error('Failed to delete review');

      toast({
        title: 'Review Deleted!',
        description: 'The review has been deleted successfully.',
      });

      setDeleteReview(null);
      fetchReviews();
    } catch (error) {
      console.error('Error deleting review:', error);
      toast({
        title: 'Error',
        description: 'Failed to delete review',
        variant: 'destructive',
      });
    }
  };

  const handleToggleApproved = async (review: Review) => {
    try {
      const response = await fetch(`/api/admin/reviews/${review.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ approved: !review.approved }),
      });

      if (!response.ok) throw new Error('Failed to update review');

      toast({
        title: review.approved ? 'Review Unapproved' : 'Review Approved',
        description: review.approved
          ? 'The review has been unapproved.'
          : 'The review has been approved.',
      });

      fetchReviews();
    } catch (error) {
      console.error('Error updating review:', error);
      toast({
        title: 'Error',
        description: 'Failed to update review',
        variant: 'destructive',
      });
    }
  };

  const resetForm = () => {
    setEditingReview(null);
    setFormData({ name: '', rating: 5, message: '', approved: false });
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, index) => (
      <Star
        key={index}
        className={`w-4 h-4 ${
          index < rating ? 'fill-primary text-primary' : 'text-muted-foreground'
        }`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between"
          >
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gradient mb-2">
                Manage Reviews
              </h1>
              <p className="text-muted-foreground">
                View, create, update, and manage customer reviews
              </p>
            </div>

            <Dialog open={isDialogOpen} onOpenChange={(open) => {
              setIsDialogOpen(open);
              if (!open) resetForm();
            }}>
              <DialogTrigger asChild>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                  <Plus className="w-5 h-5 mr-2" />
                  Add Review
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                  <DialogTitle>
                    {editingReview ? 'Edit Review' : 'Create New Review'}
                  </DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Customer Name *
                    </label>
                    <Input
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="Enter customer name"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Rating * (1-5)
                    </label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() =>
                            setFormData({ ...formData, rating: star })
                          }
                          className={`p-3 rounded-lg border-2 transition-all ${
                            formData.rating === star
                              ? 'border-primary bg-primary/10'
                              : 'border-border hover:border-primary/50'
                          }`}
                        >
                          <Star
                            className={`w-6 h-6 ${
                              formData.rating >= star
                                ? 'fill-primary text-primary'
                                : 'text-muted-foreground'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Review Message *
                    </label>
                    <Textarea
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Enter review message"
                      rows={5}
                      required
                    />
                  </div>

                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      id="approved"
                      checked={formData.approved}
                      onChange={(e) =>
                        setFormData({ ...formData, approved: e.target.checked })
                      }
                      className="w-5 h-5 rounded border-primary/20"
                    />
                    <label htmlFor="approved" className="text-sm font-medium">
                      Approve this review
                    </label>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setIsDialogOpen(false);
                        resetForm();
                      }}
                      className="flex-1"
                    >
                      Cancel
                    </Button>
                    <Button type="submit" className="flex-1">
                      {editingReview ? 'Update Review' : 'Create Review'}
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {loading ? (
          <div className="flex justify-center items-center py-32">
            <div className="flex flex-col items-center gap-4">
              <MessageSquare className="w-12 h-12 text-primary animate-pulse" />
              <p className="text-muted-foreground">Loading reviews...</p>
            </div>
          </div>
        ) : reviews.filter(r => !r.approved).length === 0 && reviews.filter(r => r.approved).length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-32"
          >
            <MessageSquare className="w-20 h-20 text-muted-foreground mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-primary mb-4">
              No Reviews Yet
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              Start by adding your first customer review
            </p>
            <Dialog open={isDialogOpen} onOpenChange={(open) => {
              setIsDialogOpen(open);
              if (!open) resetForm();
            }}>
              <DialogTrigger asChild>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                  <Plus className="w-5 h-5 mr-2" />
                  Add First Review
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                  <DialogTitle>Create New Review</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Customer Name *
                    </label>
                    <Input
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="Enter customer name"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Rating * (1-5)
                    </label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() =>
                            setFormData({ ...formData, rating: star })
                          }
                          className={`p-3 rounded-lg border-2 transition-all ${
                            formData.rating === star
                              ? 'border-primary bg-primary/10'
                              : 'border-border hover:border-primary/50'
                          }`}
                        >
                          <Star
                            className={`w-6 h-6 ${
                              formData.rating >= star
                                ? 'fill-primary text-primary'
                                : 'text-muted-foreground'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Review Message *
                    </label>
                    <Textarea
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Enter review message"
                      rows={5}
                      required
                    />
                  </div>

                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      id="approved"
                      checked={formData.approved}
                      onChange={(e) =>
                        setFormData({ ...formData, approved: e.target.checked })
                      }
                      className="w-5 h-5 rounded border-primary/20"
                    />
                    <label htmlFor="approved" className="text-sm font-medium">
                      Approve this review
                    </label>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setIsDialogOpen(false);
                        resetForm();
                      }}
                      className="flex-1"
                    >
                      Cancel
                    </Button>
                    <Button type="submit" className="flex-1">
                      Create Review
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </motion.div>
        ) : (
          <div className="space-y-12">
            {/* Pending Reviews Section */}
            {reviews.filter(r => !r.approved).length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="bg-yellow-500/10 px-4 py-2 rounded-lg">
                      <span className="text-yellow-600 font-semibold">
                        Pending Reviews
                      </span>
                    </div>
                    <span className="text-muted-foreground">
                      {reviews.filter(r => !r.approved).length} waiting for approval
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  {reviews
                    .filter(r => !r.approved)
                    .map((review, index) => (
                      <motion.div
                        key={review.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.05 }}
                      >
                        <Card className="glass-card border-l-4 border-l-yellow-500 hover:shadow-premium transition-all duration-300">
                          <CardContent className="p-6">
                            <div className="flex flex-col md:flex-row gap-4">
                              {/* Left: Customer Info */}
                              <div className="flex-shrink-0">
                                <div className="bg-yellow-500/10 w-16 h-16 rounded-full flex items-center justify-center">
                                  <span className="text-2xl font-bold text-yellow-700">
                                    {review.name.charAt(0).toUpperCase()}
                                  </span>
                                </div>
                              </div>

                              {/* Middle: Review Content */}
                              <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between mb-2">
                                  <div>
                                    <h3 className="text-xl font-bold text-primary mb-1">
                                      {review.name}
                                    </h3>
                                    <div className="flex gap-1 mb-2">
                                      {renderStars(review.rating)}
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Button
                                      variant="default"
                                      size="sm"
                                      onClick={() => handleToggleApproved(review)}
                                      className="bg-green-500 text-white hover:bg-green-600 font-medium"
                                    >
                                      <Check className="w-4 h-4 mr-2" />
                                      Approve
                                    </Button>
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => setDeleteReview(review)}
                                      className="bg-red-500/10 text-red-600 hover:bg-red-500/20"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </Button>
                                  </div>
                                </div>
                                <p className="text-muted-foreground leading-relaxed mb-2">
                                  {review.message}
                                </p>
                                <div className="flex items-center gap-2">
                                  <span className="bg-yellow-500/10 text-yellow-600 text-xs px-2 py-1 rounded-full font-medium">
                                    Pending Approval
                                  </span>
                                  <span className="text-xs text-muted-foreground/60">
                                    {formatDate(review.createdAt)}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                </div>
              </motion.div>
            )}

            {/* Approved Reviews Section */}
            {reviews.filter(r => r.approved).length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="bg-green-500/10 px-4 py-2 rounded-lg">
                      <span className="text-green-600 font-semibold">
                        Approved Reviews
                      </span>
                    </div>
                    <span className="text-muted-foreground">
                      {reviews.filter(r => r.approved).length} visible to public
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  {reviews
                    .filter(r => r.approved)
                    .map((review, index) => (
                      <motion.div
                        key={review.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.05 }}
                      >
                        <Card className="glass-card border-l-4 border-l-green-500 hover:shadow-premium transition-all duration-300">
                          <CardContent className="p-6">
                            <div className="flex flex-col md:flex-row gap-4">
                              {/* Left: Customer Info */}
                              <div className="flex-shrink-0">
                                <div className="bg-green-500/10 w-16 h-16 rounded-full flex items-center justify-center">
                                  <span className="text-2xl font-bold text-green-700">
                                    {review.name.charAt(0).toUpperCase()}
                                  </span>
                                </div>
                              </div>

                              {/* Middle: Review Content */}
                              <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between mb-2">
                                  <div>
                                    <h3 className="text-xl font-bold text-primary mb-1">
                                      {review.name}
                                    </h3>
                                    <div className="flex gap-1 mb-2">
                                      {renderStars(review.rating)}
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => handleToggleApproved(review)}
                                      className="bg-yellow-500/10 text-yellow-600 hover:bg-yellow-500/20"
                                    >
                                      <X className="w-4 h-4 mr-1" />
                                      Unapprove
                                    </Button>
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => handleEdit(review)}
                                      className="bg-blue-500/10 text-blue-600 hover:bg-blue-500/20"
                                    >
                                      <Edit className="w-4 h-4" />
                                    </Button>
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => setDeleteReview(review)}
                                      className="bg-red-500/10 text-red-600 hover:bg-red-500/20"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </Button>
                                  </div>
                                </div>
                                <p className="text-muted-foreground leading-relaxed mb-2">
                                  {review.message}
                                </p>
                                <div className="flex items-center gap-2">
                                  <span className="bg-green-500/10 text-green-600 text-xs px-2 py-1 rounded-full font-medium">
                                    Approved & Visible
                                  </span>
                                  <span className="text-xs text-muted-foreground/60">
                                    {formatDate(review.createdAt)}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                </div>
              </motion.div>
            )}
          </div>
        )}
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog
        open={!!deleteReview}
        onOpenChange={(open) => !open && setDeleteReview(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Review</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this review from{' '}
              <strong>{deleteReview?.name}</strong>? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
