'use client';

import React, { useState, useEffect } from 'react';
import { Star, MessageSquare, Send, LogIn, Heart, CheckCircle, AlertCircle } from 'lucide-react';
import Image from 'next/image';
import { submitReviewAction, getApprovedReviewsAction } from '@/app/actions/review';
import { LoginModal } from '@/components/login-modal';

interface FeedbackSectionProps {
  isAuthenticated: boolean;
}

interface Review {
  id: string;
  rating: number;
  comment?: string;
  createdAt: string;
  user: {
    name: string;
    email: string;
  };
}

export const FeedbackSection = ({ isAuthenticated }: FeedbackSectionProps) => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  useEffect(() => {
    loadReviews();
  }, []);

  const loadReviews = async () => {
    try {
      const result = await getApprovedReviewsAction();
      if (result.success && result.data) {
        setReviews(result.data);
      }
    } catch (error) {
      console.error('Failed to load reviews:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (rating === 0) {
      setSubmitMessage({
        type: 'error',
        message: 'Please select a rating before submitting.'
      });
      return;
    }

    setIsSubmitting(true);
    setSubmitMessage(null);

    try {
      const result = await submitReviewAction(rating, comment);
      
      if (result.success) {
        setSubmitMessage({
          type: 'success',
          message: result.message || 'Review submitted successfully!'
        });
        setRating(0);
        setComment("");
        // Reload reviews to include the new one if approved
        setTimeout(loadReviews, 1000);
      } else {
        setSubmitMessage({
          type: 'error',
          message: result.error || 'Failed to submit review.'
        });
      }
    } catch (error) {
      setSubmitMessage({
        type: 'error',
        message: 'An unexpected error occurred. Please try again.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
    if (diffInHours < 48) return 'Yesterday';
    
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined
    });
  };

  return (
    <>
      <div id="feedback" className="py-24 bg-zinc-50 dark:bg-zinc-900/50">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-20">

          {/* Left Column: Reviews List */}
          <div className="flex flex-col gap-10">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-[0.2em] text-primary font-bold bg-primary/10 px-4 py-1.5 rounded-full inline-block">
                Community Voices
              </span>
              <h2 className="text-4xl font-bold text-charcoal dark:text-white tracking-tight">
                Customer Experiences
              </h2>
            </div>

            <div className="space-y-6 max-h-[600px] overflow-y-auto pr-6 custom-scrollbar">
              {isLoading ? (
                <div className="text-center py-10">
                  <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                  <p className="mt-4 text-sm text-slate-500">Loading experiences...</p>
                </div>
              ) : reviews.length > 0 ? (
                reviews.map((review) => (
                  <div key={review.id} className="p-8 bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-slate-100 dark:border-white/5 group">
                    <div className="flex justify-between items-start mb-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-slate-100 dark:bg-zinc-800 rounded-full flex items-center justify-center font-bold text-primary shadow-inner">
                          {review.user.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <h4 className="font-bold text-charcoal dark:text-white group-hover:text-primary transition-colors">{review.user.name}</h4>
                          <p className="text-xs text-slate-400 font-medium">{formatDate(review.createdAt)}</p>
                        </div>
                      </div>
                      <div className="flex gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={14} className={i < review.rating ? "fill-primary text-primary" : "text-slate-200"} />
                        ))}
                      </div>
                    </div>
                    {review.comment && (
                      <p className="text-sm text-slate-500 leading-relaxed font-medium">
                        "{review.comment}"
                      </p>
                    )}
                  </div>
                ))
              ) : (
                <div className="text-center py-10">
                  <MessageSquare size={48} className="mx-auto text-slate-300 mb-4" />
                  <p className="text-slate-500 font-medium">No reviews yet. Be the first to share your experience!</p>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Interaction Hub */}
          <div className="relative">
            <div className="sticky top-32">
              <div className="p-10 bg-white dark:bg-zinc-900 rounded-3xl shadow-2xl border border-slate-100 dark:border-white/5">
                <h3 className="text-2xl font-bold text-charcoal dark:text-white mb-8 tracking-tight">
                  Add Your Experience
                </h3>

                {!isAuthenticated ? (
                  // Unauthenticated State (Guest)
                  <div className="flex flex-col items-center text-center p-10 bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl border-2 border-dashed border-slate-200 dark:border-zinc-700">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                      <LogIn size={28} className="text-primary" />
                    </div>
                    <h4 className="text-lg font-bold text-charcoal dark:text-white mb-3">Join the community</h4>
                    <p className="text-sm text-slate-500 font-medium leading-relaxed mb-8">
                      To leave a review or message tenants directly, please sign in to your account.
                    </p>
                    <button 
                      onClick={() => setIsLoginModalOpen(true)}
                      className="flex items-center gap-2 px-10 py-4 bg-primary text-white font-bold rounded-full hover:bg-primary-hover transition-all active:scale-95 shadow-xl shadow-primary/30"
                    >
                      <LogIn size={18} />
                      Sign In to Participate
                    </button>
                  </div>
                ) : (
                  // Authenticated State (Member)
                  <div className="space-y-8">
                    {submitMessage && (
                      <div className={`p-4 rounded-2xl flex items-center gap-3 ${
                        submitMessage.type === 'success' 
                          ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800' 
                          : 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 border border-red-200 dark:border-red-800'
                      }`}>
                        {submitMessage.type === 'success' ? (
                          <CheckCircle size={20} />
                        ) : (
                          <AlertCircle size={20} />
                        )}
                        <p className="text-sm font-medium">{submitMessage.message}</p>
                      </div>
                    )}

                    <div className="space-y-3">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">How would you rate us?</label>
                      <div className="flex gap-3">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            onClick={() => setRating(star)}
                            disabled={isSubmitting}
                            className="transition-all active:scale-90 disabled:opacity-50"
                          >
                            <Star
                              size={32}
                              className={`transition-colors h-10 w-10 ${
                                star <= rating ? "fill-primary text-primary" : "text-slate-200"
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Write your review (optional)</label>
                      <textarea
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="Share your thoughts with us..."
                        disabled={isSubmitting}
                        className="w-full px-6 py-5 bg-zinc-50 dark:bg-zinc-800 rounded-2xl text-charcoal dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary border border-transparent transition-all min-h-[160px] text-sm font-medium disabled:opacity-50"
                      />
                    </div>

                    <button 
                      onClick={handleSubmit}
                      disabled={isSubmitting || rating === 0}
                      className="w-full flex items-center justify-center gap-3 py-5 bg-primary text-white font-bold rounded-2xl hover:bg-primary-hover transition-all active:scale-95 shadow-xl shadow-primary/30 disabled:opacity-50 disabled:scale-100"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="inline-block animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                          Submitting...
                        </>
                      ) : (
                        <>
                          <Send size={18} />
                          Submit Review
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Login Modal */}
      <LoginModal 
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)} 
      />
    </>
  );
};
