/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { STORE_INFO } from '../data';
import { Store, Star, Award, Heart } from 'lucide-react';

interface FooterProps {
  setActiveSection: (sec: string) => void;
}

export default function Footer({ setActiveSection }: FooterProps) {
  const scrollToId = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-emerald-950 text-white border-t border-emerald-900 py-16 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-84 h-84 bg-emerald-900/40 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Upper footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-emerald-900">
          
          {/* Col 1: Brand details */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-amber-500 rounded-lg">
                <Store className="w-5 h-5 text-emerald-950" />
              </div>
              <div>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-display font-bold text-xl tracking-tight text-white">Madina Sweets</span>
                  <span className="font-urdu font-bold text-base text-amber-400">مدینہ مٹھائیاں</span>
                </div>
                <p className="text-[10px] text-emerald-200 uppercase tracking-widest font-semibold">Noor Colony, Sargodha</p>
              </div>
            </div>
            <p className="text-emerald-100/70 text-xs leading-relaxed max-w-sm">
              Sargodha’s leading budget-friendly sweet shop and customized birthday cake bakers. We take pride in 100% fresh, hygienic, and authentic traditional taste.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-200">
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span className="font-bold">4.0 / 5.0 Rating</span>
              <span className="opacity-55">•</span>
              <span>20 Customer Reviews on Google</span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-display font-extrabold text-xs uppercase tracking-wider text-amber-400">Quick Navigation</h4>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'home', label: 'Home' },
                { id: 'products', label: 'Our Sweets & Cakes' },
                { id: 'builder', label: 'Design Custom Cake 🎂' },
                { id: 'recommender', label: 'Sweet Recommender' },
                { id: 'reviews', label: 'Reviews & Feedback' },
                { id: 'contact', label: 'Locate Store' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToId(item.id)}
                  className="text-left text-xs text-emerald-100/70 hover:text-white hover:underline transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Col 3: Promise Badge */}
          <div className="md:col-span-3 bg-emerald-900/45 border border-emerald-800/40 p-5 rounded-2xl space-y-3">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-400" />
              <h4 className="font-display font-bold text-xs uppercase tracking-wider text-white">Our Quality Guarantee</h4>
            </div>
            <p className="text-[11px] text-emerald-200/80 leading-normal">
              Every celebration cake is baked fresh to order on the same day. All of our traditional sweets (Khoya sweets, barfis, and halwas) are cooked using premium ingredients and desi ghee.
            </p>
          </div>

        </div>

        {/* Bottom footer credit bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-emerald-200/50">
          <div>
            <p className="text-center sm:text-left">
              © {new Date().getFullYear()} Madina Sweets (مدینہ مٹھائیاں) Sargodha. All Rights Reserved.
            </p>
          </div>
          <div className="flex items-center gap-1">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>for Sargodha Families</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
