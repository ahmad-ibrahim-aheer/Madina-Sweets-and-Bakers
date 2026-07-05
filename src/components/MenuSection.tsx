/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ShoppingBag, Sparkles, Check, CheckCircle } from 'lucide-react';
import { PRODUCTS, STORE_INFO } from '../data';
import { Product } from '../types';

export default function MenuSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [orderedItem, setOrderedItem] = useState<Product | null>(null);

  const categories = [
    { id: 'all', label: 'All Items' },
    { id: 'cakes', label: 'Celebration Cakes 🎂' },
    { id: 'traditional_sweets', label: 'Traditional Mithai 🍬' },
    { id: 'pastries', label: 'Pastries & Puffs 🥐' },
    { id: 'daily_bakery', label: 'Daily Bakery & Tea ☕' }
  ];

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.urduName.includes(searchQuery) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const handleQuickOrder = (product: Product) => {
    const textMessage = `Assalamu Alaikum Madina Sweets! I would like to place a quick order:\n\n*Item:* ${product.name} (${product.urduName})\n*Price:* Rs. ${product.price} per ${product.unit}\n\nPlease confirm availability and total order details for pickup/delivery in Sargodha. Thank you!`;
    const encodedText = encodeURIComponent(textMessage);
    const whatsappUrl = `https://wa.me/${STORE_INFO.whatsapp}?text=${encodedText}`;
    
    // Set an ordered item temporarily for a pleasant in-app confetti/success feel
    setOrderedItem(product);
    setTimeout(() => {
      setOrderedItem(null);
      window.open(whatsappUrl, '_blank');
    }, 1500);
  };

  return (
    <section id="products" className="py-24 bg-stone-100 relative overflow-hidden">
      {/* Decorative accent */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-emerald-100/30 rounded-full blur-3xl -ml-40 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs bg-emerald-100 text-emerald-900 border border-emerald-200 px-3 py-1 rounded-full uppercase tracking-wider font-bold">
            Freshly Made Daily
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-stone-900">
            Our Delightful Sweet Menu
          </h2>
          <p className="font-urdu text-2xl text-amber-600 font-bold leading-normal">
            ہمارا لذیذ اور معیاری مینو
          </p>
          <p className="text-stone-600 text-base">
            Every item is crafted with premium ingredients, strict hygiene, and authentic Sargodha love. 
            Select an item below to order instantly via WhatsApp.
          </p>
        </div>

        {/* Search and Filters Controller */}
        <div className="space-y-6 mb-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-2xl shadow-sm border border-stone-200/60">
            
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
              <input
                type="text"
                placeholder="Search gulab jamun, fudge cake, cookies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-stone-800 placeholder-stone-400 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 transition-all text-sm"
              />
            </div>

            {/* Total Results Count */}
            <p className="text-stone-500 text-xs font-semibold px-2">
              Showing {filteredProducts.length} premium selections
            </p>
          </div>

          {/* Desktop Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-emerald-950 text-white shadow-md'
                    : 'bg-white text-stone-700 hover:bg-stone-50 border border-stone-200/50 hover:border-stone-300'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid Layout */}
        <motion.div 
          layout 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={product.id}
                className="bg-white rounded-3xl overflow-hidden border border-stone-100 hover:border-emerald-100 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col group relative"
              >
                {/* Image Showcase */}
                <div className="relative aspect-video overflow-hidden bg-stone-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Popularity Badge */}
                  {product.isPopular && (
                    <div className="absolute top-3 left-3 bg-amber-500 text-emerald-950 font-bold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full shadow-md flex items-center gap-1">
                      <Sparkles className="w-3 h-3 fill-emerald-950" />
                      Popular
                    </div>
                  )}

                  {/* Price Tag Overlay */}
                  <div className="absolute bottom-3 right-3 bg-emerald-950/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-emerald-800/40 text-amber-400 font-extrabold text-sm shadow-md">
                    Rs. {product.price} <span className="text-[10px] text-emerald-200 font-medium">/ {product.unit}</span>
                  </div>
                </div>

                {/* Card Content details */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    {/* Tags */}
                    {product.tags && product.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {product.tags.slice(0, 2).map((tag, i) => (
                          <span key={i} className="text-[10px] bg-stone-50 text-stone-500 font-bold px-2 py-0.5 rounded-full border border-stone-200/50">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Dual Titles */}
                    <div>
                      <h3 className="font-display font-extrabold text-stone-900 group-hover:text-emerald-950 transition-colors text-lg">
                        {product.name}
                      </h3>
                      <p className="font-urdu text-base text-emerald-700 font-semibold leading-normal">
                        {product.urduName}
                      </p>
                    </div>

                    <p className="text-stone-600 text-xs line-clamp-3 leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  {/* Order Controller */}
                  <button
                    onClick={() => handleQuickOrder(product)}
                    disabled={orderedItem !== null}
                    className={`w-full py-3 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 cursor-pointer border transition-all duration-300 ${
                      orderedItem?.id === product.id
                        ? 'bg-emerald-800 text-white border-emerald-800'
                        : 'bg-emerald-900 text-white hover:bg-emerald-950 border-emerald-900 hover:shadow-md hover:shadow-emerald-900/10'
                    }`}
                  >
                    {orderedItem?.id === product.id ? (
                      <>
                        <CheckCircle className="w-4 h-4 text-amber-400 animate-bounce" />
                        Generating WhatsApp Slip...
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4 text-amber-400 group-hover:rotate-12 transition-transform" />
                        Order on WhatsApp
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredProducts.length === 0 && (
            <div className="col-span-full py-16 text-center bg-white rounded-3xl border border-stone-200/60 p-8 space-y-4">
              <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mx-auto text-stone-400">
                <Search className="w-8 h-8" />
              </div>
              <h4 className="font-display font-bold text-lg text-stone-800">No Sweets Found</h4>
              <p className="text-stone-500 max-w-md mx-auto text-sm">
                We couldn't find any products matching "{searchQuery}". Try selecting another category or check the spelling.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="px-5 py-2 bg-emerald-800 text-white rounded-xl text-sm font-bold hover:bg-emerald-900 transition-colors"
              >
                Reset Search Filters
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
