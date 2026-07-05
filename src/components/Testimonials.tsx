/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { REVIEWS, STORE_INFO } from '../data';
import { Review } from '../types';
import { Star, MessageSquare, Plus, CheckCircle, Quote, Sparkles } from 'lucide-react';

export default function Testimonials() {
  const [reviews, setReviews] = useState<Review[]>(REVIEWS);
  const [showForm, setShowForm] = useState(false);
  
  // Feedback Form State
  const [authorName, setAuthorName] = useState('');
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  // Load reviews from LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem('madina_sweets_reviews');
    if (saved) {
      try {
        setReviews(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse saved reviews', e);
      }
    }
  }, []);

  // Submit Handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !reviewText.trim()) return;

    const newReview: Review = {
      id: `custom-rev-${Date.now()}`,
      author: authorName.trim(),
      rating,
      date: 'Just now',
      text: reviewText.trim(),
      avatarLetter: authorName.trim().charAt(0).toUpperCase()
    };

    const updated = [newReview, ...reviews];
    setReviews(updated);
    localStorage.setItem('madina_sweets_reviews', JSON.stringify(updated));

    setIsSuccess(true);
    setTimeout(() => {
      // Reset form states
      setAuthorName('');
      setRating(5);
      setReviewText('');
      setIsSuccess(false);
      setShowForm(false);
    }, 2000);
  };

  return (
    <section id="reviews" className="py-24 bg-stone-50 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-100/20 rounded-full blur-3xl pointer-events-none -ml-40"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading & Google Ratings Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-8 space-y-4 text-center lg:text-left">
            <span className="text-xs bg-emerald-100 text-emerald-900 border border-emerald-200 px-3 py-1 rounded-full uppercase tracking-wider font-bold">
              Customer Feedback
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-stone-900">
              Loved by Sargodha Families
            </h2>
            <p className="font-urdu text-2xl text-amber-600 font-bold leading-normal">
              گاہکوں کی پسندیدہ اور معتبر دکان
            </p>
            <p className="text-stone-600 text-base max-w-2xl">
              Don’t just take our word for it. Here is what real customers are saying about Madina Sweets on Google. We take immense pride in baking the freshest celebration cakes and serving delightful sweets at unbeatable prices.
            </p>
          </div>

          {/* Rating Summary Box */}
          <div className="lg:col-span-4 bg-white border border-stone-200 rounded-3xl p-6 shadow-md text-center flex flex-col items-center justify-center space-y-3 shrink-0">
            <span className="text-stone-500 text-xs font-bold uppercase tracking-wider">Overall Rating</span>
            <p className="text-5xl font-extrabold text-stone-950 font-display">
              {STORE_INFO.rating.toFixed(1)}
            </p>
            
            {/* Stars */}
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  className={`w-5 h-5 ${
                    s <= Math.floor(STORE_INFO.rating) ? 'text-amber-500 fill-amber-500' : 'text-stone-200'
                  }`}
                />
              ))}
            </div>

            <p className="text-xs text-stone-500 font-semibold">
              Based on {STORE_INFO.reviewCount} Google reviews
            </p>

            <button
              onClick={() => setShowForm(!showForm)}
              className="mt-2 w-full py-2.5 px-4 bg-emerald-900 hover:bg-emerald-950 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Write a Review
            </button>
          </div>
        </div>

        {/* review submission form modal */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-12 overflow-hidden bg-white rounded-3xl border border-emerald-100 p-6 sm:p-8 shadow-lg max-w-2xl mx-auto space-y-6"
            >
              <div className="flex items-center justify-between border-b border-stone-100 pb-3">
                <h3 className="font-display font-bold text-stone-900 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-500" />
                  Tell Us About Your Experience
                </h3>
                <button 
                  onClick={() => setShowForm(false)}
                  className="text-stone-400 hover:text-stone-700 text-xs font-bold"
                >
                  Cancel
                </button>
              </div>

              {isSuccess ? (
                <div className="py-12 text-center space-y-3">
                  <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto animate-bounce" />
                  <p className="font-bold text-stone-900">Thank you Ahmad!</p>
                  <p className="text-xs text-stone-500">Your review was posted and added to the community wall instantly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Author Name */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-stone-600 block">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Ahmad Ibrahim"
                      value={authorName}
                      onChange={(e) => setAuthorName(e.target.value)}
                      className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-emerald-800"
                    />
                  </div>

                  {/* Star Rating select */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-stone-600 block">Overall Rating</label>
                    <div className="flex items-center gap-2">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setRating(s)}
                          className="p-1 cursor-pointer hover:scale-110 transition-transform"
                        >
                          <Star className={`w-6 h-6 ${s <= rating ? 'text-amber-500 fill-amber-500' : 'text-stone-200'}`} />
                        </button>
                      ))}
                      <span className="text-xs text-stone-500 font-semibold ml-2">({rating} out of 5)</span>
                    </div>
                  </div>

                  {/* Review text */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-stone-600 block">Your Comments</label>
                    <textarea
                      required
                      rows={3}
                      placeholder="What did you love? (e.g. Fresh cakes, friendly service, traditional halwa...)"
                      value={reviewText}
                      onChange={(e) => setReviewText(e.target.value)}
                      className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-emerald-800"
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="w-full py-3 bg-emerald-900 hover:bg-emerald-950 text-white font-bold rounded-xl text-sm shadow-md transition-colors cursor-pointer"
                  >
                    Submit Review to Wall
                  </button>
                </form>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className={`bg-white border border-stone-100 rounded-3xl p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow relative flex flex-col justify-between ${
                rev.highlighted ? 'border-l-4 border-l-amber-500' : ''
              }`}
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-stone-100 pointer-events-none" />

              <div className="space-y-4">
                {/* Stars and date */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`w-4 h-4 ${
                          s <= rev.rating ? 'text-amber-500 fill-amber-500' : 'text-stone-200'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-stone-400 font-medium">{rev.date}</span>
                </div>

                {/* Text */}
                <p className="text-stone-600 text-sm leading-relaxed font-sans">
                  "{rev.text}"
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-3 pt-6 mt-6 border-t border-stone-50">
                <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-800 font-extrabold flex items-center justify-center text-sm shadow-inner">
                  {rev.avatarLetter}
                </div>
                <div>
                  <h4 className="font-bold text-stone-800 text-xs font-display">{rev.author}</h4>
                  <p className="text-[10px] text-stone-400">Verified Customer</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
