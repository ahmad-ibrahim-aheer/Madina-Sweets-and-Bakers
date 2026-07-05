/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Calendar, ArrowRight, MessageSquare, Star, Heart } from 'lucide-react';
import { STORE_INFO } from '../data';

interface HeroProps {
  setActiveSection: (section: string) => void;
}

export default function Hero({ setActiveSection }: HeroProps) {
  const scrollToId = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center bg-stone-50 pt-24 overflow-hidden">
      {/* Background Decorative Accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-100/40 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-50/70 rounded-full blur-3xl -ml-40 -mb-40 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Text Copy */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            {/* Business status / rating badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2 bg-emerald-50 border border-emerald-100 rounded-full py-1.5 px-4 text-emerald-900 shadow-sm"
            >
              <span className="flex items-center text-amber-500 font-bold text-sm gap-1">
                <Star className="w-4 h-4 fill-amber-500" />
                {STORE_INFO.rating} / 5.0
              </span>
              <span className="text-emerald-300">|</span>
              <span className="text-xs font-semibold tracking-wide text-emerald-800">
                {STORE_INFO.reviewCount} Genuine Google Reviews
              </span>
              <span className="text-emerald-300">|</span>
              <span className="text-xs bg-emerald-200/60 text-emerald-950 font-bold px-2 py-0.5 rounded-full">
                Sargodha's Best Value
              </span>
            </motion.div>

            {/* Main Header Heading */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-stone-900 leading-[1.1]"
              >
                Fresh Celebration Cakes &{' '}
                <span className="text-emerald-800 relative inline-block">
                  Traditional Mithai
                  <svg className="absolute -bottom-2 left-0 w-full h-2 text-amber-500" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M0,5 Q50,10 100,5" stroke="currentColor" strokeWidth="3" fill="none" />
                  </svg>
                </span>
              </motion.h1>

              {/* Urdu Name and Subtitle */}
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="font-urdu text-3xl sm:text-4xl text-amber-600 font-bold py-1 leading-relaxed"
              >
                مدینہ مٹھائیاں اور بیکرز سرگودھا
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-stone-600 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed"
              >
                Welcome to <strong className="text-emerald-950">Madina Sweets</strong>, your trusted family bakery in Noor Colony, Sargodha.
                Famous for our exceptionally fresh customized birthday cakes, mouth-watering traditional Pakistani sweets, and daily oven-fresh snacks at budget-friendly prices.
              </motion.p>
            </div>

            {/* Quick business highlight points */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2"
            >
              {[
                { label: 'Fresh Cakes 🎂', desc: 'Baked on order' },
                { label: 'Quality Sweets 🍬', desc: '100% Pure ingredients' },
                { label: 'Affordable 💵', desc: 'Excellent prices' },
                { label: 'Friendly Staff 👨‍🍳', desc: 'Sargodha warmth' }
              ].map((item, idx) => (
                <div key={idx} className="p-3 bg-white border border-stone-100 rounded-xl shadow-sm text-center">
                  <p className="font-display font-bold text-emerald-900 text-sm">{item.label}</p>
                  <p className="text-[10px] text-stone-500">{item.desc}</p>
                </div>
              ))}
            </motion.div>

            {/* Call To Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4"
            >
              <button
                onClick={() => scrollToId('products')}
                className="w-full sm:w-auto px-8 py-4 bg-emerald-800 hover:bg-emerald-900 text-white rounded-2xl font-bold transition-all duration-300 shadow-lg shadow-emerald-900/10 hover:shadow-xl hover:shadow-emerald-900/20 flex items-center justify-center gap-2 group cursor-pointer"
              >
                Explore Sweet Menu
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => scrollToId('builder')}
                className="w-full sm:w-auto px-8 py-4 bg-white border-2 border-amber-500 text-stone-900 hover:bg-amber-50 rounded-2xl font-bold transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                Design Custom Cake 🎂
              </button>

              <a
                href={`https://wa.me/${STORE_INFO.whatsapp}?text=Hi%20Madina%20Sweets%2C%20I%20would%20like%20to%20ask%20about%20your%20cakes%20and%20sweets.`}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-6 py-4 bg-amber-500 hover:bg-amber-600 text-emerald-950 rounded-2xl font-bold transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <MessageSquare className="w-5 h-5" />
                WhatsApp Order
              </a>
            </motion.div>
          </div>

          {/* Hero Collage Graphic */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0">
            {/* Behind glowing element */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-amber-400/25 rounded-full blur-3xl"></div>

            {/* Collage Grid */}
            <div className="grid grid-cols-12 gap-4 relative z-10">
              {/* Feature 1: Large Main Sweets Showcase */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7 }}
                className="col-span-8 overflow-hidden rounded-3xl shadow-xl border-4 border-white aspect-square relative group"
              >
                <img
                  src="https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=800&q=80"
                  alt="Traditional Pakistani Sweets Mithai"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-4">
                  <div>
                    <span className="px-2 py-0.5 bg-amber-500 text-emerald-950 font-bold text-[10px] rounded-full uppercase tracking-wider">
                      Special Mithai
                    </span>
                    <p className="text-white font-bold text-lg mt-1 font-display">Pure Khoya Gulab Jamun</p>
                  </div>
                </div>
              </motion.div>

              {/* Feature 2: Celebration Cake */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="col-span-4 overflow-hidden rounded-2xl shadow-lg border-2 border-white aspect-square relative group mt-10"
              >
                <img
                  src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80"
                  alt="Custom Celebration Cake"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-2">
                  <p className="text-white font-bold text-xs font-display">Royal Cakes</p>
                </div>
              </motion.div>

              {/* Feature 3: Bakery Pastry counter */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="col-span-5 overflow-hidden rounded-2xl shadow-lg border-2 border-white aspect-square relative group -mt-10"
              >
                <img
                  src="https://images.unsplash.com/photo-1608686207856-001b95cf60ca?auto=format&fit=crop&w=800&q=80"
                  alt="Freshly baked cream rolls and pastries"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-2.5">
                  <p className="text-white font-bold text-xs font-display">Cream Rolls</p>
                </div>
              </motion.div>

              {/* Feature 4: High tea / Tea companion baking */}
              <motion.div
                initial={{ opacity: 0, y: 20, x: 20 }}
                animate={{ opacity: 1, y: 0, x: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="col-span-7 overflow-hidden rounded-3xl shadow-xl border-4 border-white aspect-[4/3] relative group mt-2"
              >
                <img
                  src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80"
                  alt="Delicious Almond cookies"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-4">
                  <div>
                    <p className="text-white font-bold text-sm font-display">Fresh Cookies & Rusk</p>
                    <p className="text-amber-300 text-[10px] font-semibold">Perfect with Sargodha Chai</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Float badge overlaying the photos */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              className="absolute -bottom-6 -left-6 bg-emerald-900 border border-emerald-800 text-white rounded-2xl p-4 shadow-xl z-20 flex items-center gap-3"
            >
              <div className="p-2 bg-amber-500 rounded-lg">
                <Sparkles className="w-5 h-5 text-emerald-950" />
              </div>
              <div>
                <p className="text-xs text-emerald-200">Starting from only</p>
                <p className="font-display font-extrabold text-amber-400 text-lg">Rs. 45 / piece</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
