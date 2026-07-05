/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RECOMMENDATION_SCENARIOS, PRODUCTS, STORE_INFO } from '../data';
import { Gift, Sparkles, Heart, Coffee, Cake, Compass, Check, ChevronRight } from 'lucide-react';
import { RecommendationScenario, Product } from '../types';

export default function SweetRecommender() {
  const [selectedScenarioId, setSelectedScenarioId] = useState('scen-birthday');
  const [flavorPreference, setFlavorPreference] = useState<'any' | 'extra-sweet' | 'light'>('any');

  const activeScenario = useMemo(() => {
    return RECOMMENDATION_SCENARIOS.find(s => s.id === selectedScenarioId) || RECOMMENDATION_SCENARIOS[0];
  }, [selectedScenarioId]);

  // Map icon names to components
  const getIcon = (name: string) => {
    switch (name) {
      case 'Cake': return <Cake className="w-5 h-5 text-amber-500" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-amber-500" />;
      case 'Gift': return <Gift className="w-5 h-5 text-amber-500" />;
      case 'Coffee': return <Coffee className="w-5 h-5 text-amber-500" />;
      default: return <Compass className="w-5 h-5 text-amber-500" />;
    }
  };

  // Filter recommended items based on active scenario and flavor preference
  const recommendedProducts = useMemo(() => {
    const productsInScenario = PRODUCTS.filter(p => activeScenario.suggestedItems.includes(p.id));
    
    if (flavorPreference === 'any') return productsInScenario;
    if (flavorPreference === 'extra-sweet') {
      // Filter for syrupy/sweet items like gulab jamun, fudge cake, sohan halwa
      return productsInScenario.filter(p => p.tags?.some(t => ['Syrupy', 'Ghee', 'Sargodha Special', 'Chocolate'].includes(t)) || p.category === 'traditional_sweets');
    }
    if (flavorPreference === 'light') {
      // Light items like strawberries, fruit cake, biscuits, butter cookies, pastries
      return productsInScenario.filter(p => p.tags?.some(t => ['Fresh Cream', 'Fruit', 'Tea Companion', 'Everyday', 'Biscuits'].includes(t)) || p.category === 'daily_bakery' || p.category === 'pastries');
    }

    return productsInScenario;
  }, [activeScenario, flavorPreference]);

  // Order entire recommended combo
  const handleOrderCombo = () => {
    const itemsText = recommendedProducts.map(p => `- ${p.name} (${p.urduName}) @ Rs. ${p.price}/${p.unit}`).join('\n');
    const totalPrice = recommendedProducts.reduce((sum, p) => sum + p.price, 0);

    const message = `Assalamu Alaikum Madina Sweets! I used your web Sweet Recommender for *${activeScenario.title}*:\n\n` +
      `I want to order this recommended sweet combination:\n${itemsText}\n\n` +
      `*Recommended Category:* ${activeScenario.recommendedCategory.replace('_', ' ').toUpperCase()}\n` +
      `*Approx. Combined Cost:* Rs. ${totalPrice}\n\n` +
      `Please let me know if these are fresh and ready for pickup/takeout!`;

    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${STORE_INFO.whatsapp}?text=${encoded}`, '_blank');
  };

  return (
    <section id="recommender" className="py-24 bg-stone-100 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-50/40 rounded-full blur-3xl pointer-events-none -mt-40"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs bg-emerald-100 text-emerald-900 border border-emerald-200 px-3 py-1 rounded-full uppercase tracking-wider font-bold">
            Occasion Guide
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-stone-900">
            Find the Perfect Sweet Gift
          </h2>
          <p className="font-urdu text-2xl text-amber-600 font-bold leading-normal">
            اپنی تقریب کے مطابق مٹھائی منتخب کریں
          </p>
          <p className="text-stone-600 text-base">
            Not sure what to buy? Let our smart recommender find the perfect selection for your specific Sargodha celebration or daily snack routine!
          </p>
        </div>

        {/* Interactive Columns Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-8">
          
          {/* Left Column: Occasion Cards Selector */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-display font-extrabold text-stone-800 text-sm uppercase tracking-wider px-2">
              Select Your Occasion
            </h3>
            
            <div className="space-y-3">
              {RECOMMENDATION_SCENARIOS.map((scenario) => {
                const isActive = scenario.id === selectedScenarioId;
                return (
                  <button
                    key={scenario.id}
                    onClick={() => setSelectedScenarioId(scenario.id)}
                    className={`w-full p-4 rounded-2xl text-left border transition-all duration-300 flex items-start gap-4 cursor-pointer ${
                      isActive
                        ? 'bg-emerald-900 text-white border-emerald-950 shadow-md'
                        : 'bg-white text-stone-700 border-stone-200/50 hover:bg-stone-50 hover:border-stone-300'
                    }`}
                  >
                    <div className={`p-2.5 rounded-xl ${isActive ? 'bg-amber-500/20 text-amber-300' : 'bg-stone-100 text-stone-500'}`}>
                      {getIcon(scenario.iconName)}
                    </div>
                    <div>
                      <h4 className={`font-bold text-sm ${isActive ? 'text-white' : 'text-stone-800'}`}>
                        {scenario.title}
                      </h4>
                      <p className={`text-xs mt-1 leading-snug line-clamp-2 ${isActive ? 'text-emerald-200' : 'text-stone-500'}`}>
                        {scenario.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Sweet Suggestions Details Panel */}
          <div className="lg:col-span-8 bg-white rounded-3xl border border-stone-200 shadow-md p-6 sm:p-8 space-y-8">
            
            {/* Header: Occasion description & preferences */}
            <div className="pb-6 border-b border-stone-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] text-emerald-800 bg-emerald-50 font-bold px-2.5 py-1 rounded-full uppercase">
                  Active Occasion Recommendation
                </span>
                <h3 className="font-display font-extrabold text-stone-950 text-xl mt-1.5 flex items-center gap-2">
                  {activeScenario.title}
                </h3>
              </div>

              {/* Sweet flavor sweetness toggle filters */}
              <div className="flex items-center gap-1.5 bg-stone-50 p-1 rounded-xl border border-stone-200/50 shrink-0 self-start sm:self-center">
                <span className="text-[10px] font-semibold text-stone-400 px-2">Sweetness:</span>
                {[
                  { id: 'any', label: 'Any' },
                  { id: 'extra-sweet', label: 'Rich' },
                  { id: 'light', label: 'Light' }
                ].map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setFlavorPreference(p.id as any)}
                    className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                      flavorPreference === p.id
                        ? 'bg-emerald-900 text-white shadow-xs'
                        : 'text-stone-600 hover:bg-stone-150'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Recommended Products Stack */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-stone-400 uppercase tracking-wider">
                Recommended Bakery & Sweet Selections
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <AnimatePresence mode="popLayout">
                  {recommendedProducts.map((p) => (
                    <motion.div
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      key={p.id}
                      className="p-4 bg-stone-50 rounded-2xl border border-stone-200/50 flex gap-4 group"
                    >
                      <img
                        src={p.image}
                        alt={p.name}
                        referrerPolicy="no-referrer"
                        className="w-16 h-16 rounded-xl object-cover shrink-0 shadow-sm"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1">
                          <h5 className="font-bold text-stone-800 text-xs truncate group-hover:text-emerald-950">
                            {p.name}
                          </h5>
                          <span className="text-xs font-extrabold text-emerald-800 shrink-0 font-display">
                            Rs.{p.price}
                          </span>
                        </div>
                        <p className="font-urdu text-xs text-amber-600 font-semibold leading-normal mt-0.5">
                          {p.urduName}
                        </p>
                        <p className="text-[10px] text-stone-500 leading-snug line-clamp-2 mt-1">
                          {p.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {recommendedProducts.length === 0 && (
                  <div className="col-span-full py-10 text-center bg-stone-50 rounded-2xl border border-stone-200 border-dashed">
                    <p className="text-stone-500 text-xs font-medium">No items match your specific sweetness filter for this occasion.</p>
                    <button 
                      onClick={() => setFlavorPreference('any')}
                      className="text-emerald-800 hover:underline font-bold text-xs mt-1.5"
                    >
                      Show all recommended items
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Recommendation footer summary & combo action */}
            {recommendedProducts.length > 0 && (
              <div className="pt-6 border-t border-stone-100 flex flex-col sm:flex-row items-center justify-between gap-4 bg-stone-50/50 -mx-6 sm:-mx-8 -mb-6 sm:-mb-8 p-6 rounded-b-3xl">
                <div className="text-center sm:text-left">
                  <p className="text-[10px] text-stone-500 font-bold uppercase tracking-wider">Combo Pack Recommendation</p>
                  <p className="text-xs text-stone-600 mt-1">
                    Get all <strong className="text-emerald-950 font-bold">{recommendedProducts.length} items</strong> for your celebration.
                  </p>
                </div>

                <button
                  onClick={handleOrderCombo}
                  className="w-full sm:w-auto px-5 py-3 bg-emerald-800 hover:bg-emerald-950 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-md shadow-emerald-950/5 transition-all cursor-pointer"
                >
                  <span>Order Recommender Combo on WhatsApp</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}

          </div>
        </div>
      </div>
    </section>
  );
}
