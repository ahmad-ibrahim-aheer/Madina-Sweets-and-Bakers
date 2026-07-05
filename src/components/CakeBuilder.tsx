/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { CAKE_BUILDER_OPTIONS, STORE_INFO } from '../data';
import { Cake, Sparkles, ShoppingCart, MessageSquare, RefreshCw, PenTool } from 'lucide-react';

export default function CakeBuilder() {
  // Builder State
  const [selectedFlavorId, setSelectedFlavorId] = useState('choc-fudge');
  const [selectedSizeId, setSelectedSizeId] = useState('2-pound');
  const [selectedFrostingId, setSelectedFrostingId] = useState('classic-whip');
  const [selectedToppings, setSelectedToppings] = useState<string[]>(['cherries']);
  const [customText, setCustomText] = useState('');
  const [isOrderBouncing, setIsOrderBouncing] = useState(false);

  // Active items
  const activeFlavor = useMemo(() => {
    return CAKE_BUILDER_OPTIONS.flavors.find(f => f.id === selectedFlavorId) || CAKE_BUILDER_OPTIONS.flavors[0];
  }, [selectedFlavorId]);

  const activeSize = useMemo(() => {
    return CAKE_BUILDER_OPTIONS.sizes.find(s => s.id === selectedSizeId) || CAKE_BUILDER_OPTIONS.sizes[1];
  }, [selectedSizeId]);

  const activeFrosting = useMemo(() => {
    return CAKE_BUILDER_OPTIONS.frostings.find(f => f.id === selectedFrostingId) || CAKE_BUILDER_OPTIONS.frostings[0];
  }, [selectedFrostingId]);

  // Price Calculation
  const totalPrice = useMemo(() => {
    let price = activeSize.basePrice * activeFlavor.priceMultiplier;
    
    // Add toppings
    selectedToppings.forEach(toppingId => {
      const top = CAKE_BUILDER_OPTIONS.toppings.find(t => t.id === toppingId);
      if (top) {
        price += top.price;
      }
    });

    // Custom text adds a tiny charge if specified
    if (customText.trim().length > 0) {
      price += 50; 
    }

    return Math.round(price);
  }, [activeFlavor, activeSize, selectedToppings, customText]);

  // Toggle Topping selection
  const handleToppingToggle = (toppingId: string) => {
    if (selectedToppings.includes(toppingId)) {
      setSelectedToppings(selectedToppings.filter(id => id !== toppingId));
    } else {
      setSelectedToppings([...selectedToppings, toppingId]);
    }
  };

  // Reset Configuration
  const handleReset = () => {
    setSelectedFlavorId('choc-fudge');
    setSelectedSizeId('2-pound');
    setSelectedFrostingId('classic-whip');
    setSelectedToppings(['cherries']);
    setCustomText('');
  };

  // WhatsApp Message Generator
  const handleCheckout = () => {
    setIsOrderBouncing(true);

    const toppingsList = selectedToppings.length > 0 
      ? selectedToppings.map(id => {
          const top = CAKE_BUILDER_OPTIONS.toppings.find(t => t.id === id);
          return top ? `${top.icon} ${top.name}` : id;
        }).join(', ')
      : 'No extra toppings';

    const textMessage = `Assalamu Alaikum Madina Sweets! 🎂\nI have custom-designed a celebration cake on your website:\n\n` +
      `*🍰 Flavor:* ${activeFlavor.name}\n` +
      `*⚖️ Weight:* ${activeSize.label}\n` +
      `*🧁 Frosting Style:* ${activeFrosting.name}\n` +
      `*🍒 Extras:* ${toppingsList}\n` +
      `*✍️ Writing on Cake:* ${customText.trim() ? `"${customText}"` : 'None requested'}\n\n` +
      `*💰 Calculated Price:* Rs. ${totalPrice}\n\n` +
      `Please let me know if you can bake this fresh for me. What are the delivery/pickup slots?`;

    const encodedText = encodeURIComponent(textMessage);
    const whatsappUrl = `https://wa.me/${STORE_INFO.whatsapp}?text=${encodedText}`;

    setTimeout(() => {
      setIsOrderBouncing(false);
      window.open(whatsappUrl, '_blank');
    }, 1200);
  };

  // Dynamic Cake Color Map for Visual representation
  const getCakeColor = (id: string) => {
    switch (id) {
      case 'choc-fudge': return { sponge: '#4A2A18', cream: '#5C3826', detail: '#3D2314' };
      case 'vanilla-cream': return { sponge: '#FFF9E6', cream: '#FAF3DC', detail: '#E0CE9B' };
      case 'strawberry-frais': return { sponge: '#FFC5D3', cream: '#FFA3BB', detail: '#FF6B8B' };
      case 'pineapple-glaze': return { sponge: '#FFFAE0', cream: '#FFF09E', detail: '#FFD700' };
      case 'red-velvet': return { sponge: '#900C1C', cream: '#FDFCFA', detail: '#D01C2E' };
      default: return { sponge: '#4A2A18', cream: '#5C3826', detail: '#3D2314' };
    }
  };

  const colors = getCakeColor(selectedFlavorId);

  // Number of tiers to draw based on weight
  const tiers = useMemo(() => {
    if (activeSize.value <= 1) return [1];
    if (activeSize.value <= 3) return [1.2, 0.95]; // 2 tiers
    return [1.3, 1.05, 0.8]; // 3 tiers for 5-pound cake
  }, [activeSize]);

  return (
    <section id="builder" className="py-24 bg-stone-50 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-100/30 rounded-full blur-3xl pointer-events-none -mr-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs bg-amber-100 text-amber-900 border border-amber-200 px-3 py-1 rounded-full uppercase tracking-wider font-bold">
            Interactive Bakery Sandbox
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-stone-900">
            Design Your Celebration Cake
          </h2>
          <p className="font-urdu text-2xl text-amber-600 font-bold leading-normal">
            اپنا پسندیدہ کیک ڈیزائن کریں
          </p>
          <p className="text-stone-600 text-base">
            Create your dream cake step-by-step. Choose flavors, sizing, and decorations, watch it build in real-time, and get a friendly price estimate.
          </p>
        </div>

        {/* Builder Interactive Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-8">
          
          {/* LEFT: Visual Sandbox Mockup */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-stone-200 shadow-md p-6 sm:p-8 flex flex-col items-center justify-center sticky top-28 h-auto min-h-[450px]">
            <div className="absolute top-4 left-4 bg-stone-50 border border-stone-200 text-[10px] text-stone-500 font-mono rounded-lg px-2.5 py-1 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-500" />
              Live Virtual Preview
            </div>

            <button
              onClick={handleReset}
              className="absolute top-4 right-4 p-2 bg-stone-50 text-stone-500 hover:text-emerald-950 hover:bg-stone-100 rounded-lg border border-stone-200 cursor-pointer transition-colors"
              title="Reset configuration"
            >
              <RefreshCw className="w-4 h-4" />
            </button>

            {/* Visual Cake Canvas Stack */}
            <div className="w-full flex-1 flex flex-col items-center justify-center py-10 relative select-none">
              
              {/* Stand Plate */}
              <div className="w-72 h-4 bg-stone-200 rounded-full shadow-lg relative z-0 mt-auto">
                <div className="w-16 h-12 bg-stone-300 mx-auto -mt-1 rounded-b-xl shadow-inner"></div>
              </div>

              {/* Dynamic Stacking Tiers */}
              <div className="absolute bottom-11 left-0 right-0 flex flex-col items-center gap-1.5 z-10">
                {tiers.map((scale, index) => {
                  const reverseIndex = tiers.length - 1 - index;
                  return (
                    <motion.div
                      key={index}
                      initial={{ scale: 0, y: -50 }}
                      animate={{ scale: scale, y: 0 }}
                      transition={{ type: 'spring', damping: 15 }}
                      className="relative origin-bottom"
                      style={{ 
                        width: '180px', 
                        height: `${60 - reverseIndex * 5}px`,
                        zIndex: index + 5
                      }}
                    >
                      {/* Cylinder Top (Frosting & Icing Top) */}
                      <div 
                        className="absolute inset-x-0 top-0 h-8 rounded-full shadow-inner border-t border-white/20"
                        style={{ backgroundColor: colors.cream }}
                      >
                        {/* Render Toppings on Top Tier only */}
                        {index === tiers.length - 1 && (
                          <div className="absolute inset-0 flex items-center justify-center">
                            {selectedToppings.map((topId, tid) => {
                              const item = CAKE_BUILDER_OPTIONS.toppings.find(t => t.id === topId);
                              if (!item) return null;
                              return (
                                <motion.span
                                  key={topId}
                                  initial={{ opacity: 0, scale: 0 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  transition={{ delay: tid * 0.1 }}
                                  className="text-lg absolute filter drop-shadow"
                                  style={{
                                    left: `${25 + tid * 15}%`,
                                    top: `${20 + (tid % 2) * 10}%`,
                                  }}
                                >
                                  {item.icon}
                                </motion.span>
                              );
                            })}
                          </div>
                        )}

                        {/* Custom Fondant Text Visual Writing Overlay */}
                        {index === tiers.length - 1 && customText.trim() && (
                          <div className="absolute inset-x-4 top-2 text-center select-none pointer-events-none">
                            <motion.span 
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              className="text-[10px] font-display font-semibold px-2 py-0.5 bg-amber-500/90 text-emerald-950 rounded border border-amber-600/20 shadow-md inline-block max-w-[130px] truncate"
                            >
                              ✍️ {customText}
                            </motion.span>
                          </div>
                        )}
                      </div>

                      {/* Cylinder Side (Sponge & Layer Detail) */}
                      <div 
                        className="absolute inset-x-0 bottom-0 top-4 rounded-b-3xl border-b-4 border-black/10 overflow-hidden"
                        style={{ backgroundColor: colors.sponge }}
                      >
                        {/* Middle Cream Stripe */}
                        <div 
                          className="absolute inset-x-0 top-[40%] h-3"
                          style={{ backgroundColor: colors.cream, opacity: 0.85 }}
                        ></div>
                      </div>
                    </motion.div>
                  );
                })}

                {/* Sparkling candles / micro sparks on top */}
                <motion.div
                  animate={{ y: [0, -3, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                  className="w-1.5 h-7 bg-amber-500 rounded-full relative bottom-2 shadow-inner z-50 flex items-center justify-center"
                >
                  <span className="w-3 h-3 bg-red-500 rounded-full absolute -top-2 blur-[1px] animate-pulse"></span>
                  <span className="w-1.5 h-1.5 bg-yellow-300 rounded-full absolute -top-1.5"></span>
                </motion.div>
              </div>
            </div>

            {/* Quick specifications breakdown */}
            <div className="w-full pt-6 border-t border-stone-100 flex items-center justify-between">
              <div>
                <p className="text-[11px] text-stone-500 font-medium uppercase tracking-wider">Estimated Total</p>
                <p className="text-2xl font-extrabold text-emerald-900 font-display">
                  Rs. {totalPrice}
                </p>
                <p className="text-[10px] text-emerald-700 font-semibold font-display">
                  Rs. {Math.round(totalPrice / activeSize.value)} / pound
                </p>
              </div>

              <div className="text-right">
                <span className="inline-block px-2.5 py-1 bg-emerald-50 text-emerald-800 font-bold text-[11px] rounded-lg border border-emerald-100">
                  {activeSize.label.split('(')[0]}
                </span>
                <p className="text-[10px] text-stone-500 mt-1 truncate max-w-[150px]">{activeFlavor.name}</p>
              </div>
            </div>
          </div>

          {/* RIGHT: Selection Controls panel */}
          <div className="lg:col-span-7 space-y-8 bg-white rounded-3xl border border-stone-200/80 shadow-md p-6 sm:p-8">
            
            {/* 1. Size / Sizing selection */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-emerald-50 text-emerald-800 flex items-center justify-center font-bold text-xs">1</span>
                <h3 className="font-display font-extrabold text-stone-900 text-base">Select Cake Weight / Size</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CAKE_BUILDER_OPTIONS.sizes.map((size) => (
                  <button
                    key={size.id}
                    onClick={() => setSelectedSizeId(size.id)}
                    className={`p-3.5 rounded-2xl text-left border-2 transition-all cursor-pointer flex justify-between items-center ${
                      selectedSizeId === size.id
                        ? 'border-emerald-800 bg-emerald-50/20 shadow-sm'
                        : 'border-stone-100 hover:border-stone-300'
                    }`}
                  >
                    <div>
                      <p className="font-semibold text-stone-800 text-sm">{size.label.split('(')[0]}</p>
                      <p className="text-[10px] text-stone-500 font-display">{size.label.split('(')[1]?.replace(')', '') || ''}</p>
                    </div>
                    <span className="font-bold text-xs text-emerald-800 bg-emerald-100/60 px-2.5 py-1 rounded-lg">
                      Rs. {size.basePrice}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Flavor selection */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-emerald-50 text-emerald-800 flex items-center justify-center font-bold text-xs">2</span>
                <h3 className="font-display font-extrabold text-stone-900 text-base">Choose Batter & Sponge Flavor</h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {CAKE_BUILDER_OPTIONS.flavors.map((flv) => (
                  <button
                    key={flv.id}
                    onClick={() => setSelectedFlavorId(flv.id)}
                    className={`p-3 rounded-2xl border-2 text-center transition-all cursor-pointer relative flex flex-col items-center gap-2 ${
                      selectedFlavorId === flv.id
                        ? 'border-emerald-800 bg-emerald-50/20 shadow-sm'
                        : 'border-stone-100 hover:border-stone-300'
                    }`}
                  >
                    {/* Tiny Color Swatch circle */}
                    <div className={`w-8 h-8 rounded-full border-2 shadow-inner ${flv.color}`}></div>
                    
                    <div>
                      <p className="font-bold text-xs text-stone-800 leading-tight">{flv.name.replace('Royal ', '')}</p>
                      {flv.priceMultiplier !== 1 && (
                        <p className="text-[9px] text-emerald-700 font-bold mt-0.5">
                          {flv.priceMultiplier > 1 ? `+${Math.round((flv.priceMultiplier - 1) * 100)}%` : `-${Math.round((1 - flv.priceMultiplier) * 100)}%`}
                        </p>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Frosting styling */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-emerald-50 text-emerald-800 flex items-center justify-center font-bold text-xs">3</span>
                <h3 className="font-display font-extrabold text-stone-900 text-base">Select Frosting Icing</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {CAKE_BUILDER_OPTIONS.frostings.map((frs) => (
                  <button
                    key={frs.id}
                    onClick={() => setSelectedFrostingId(frs.id)}
                    className={`p-3 rounded-2xl border-2 text-left sm:text-center transition-all cursor-pointer flex sm:flex-col items-center gap-2 ${
                      selectedFrostingId === frs.id
                        ? 'border-emerald-800 bg-emerald-50/20 shadow-sm'
                        : 'border-stone-100 hover:border-stone-300'
                    }`}
                  >
                    {/* Swatch */}
                    <div className="w-4 h-4 rounded-full border border-stone-300 shadow-inner shrink-0" style={{ backgroundColor: frs.color }}></div>
                    <div>
                      <p className="font-bold text-xs text-stone-800 leading-tight">{frs.name}</p>
                      <p className="text-[9px] text-stone-400 mt-1 leading-snug">{frs.description}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Extra Toppings */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-emerald-50 text-emerald-800 flex items-center justify-center font-bold text-xs">4</span>
                <h3 className="font-display font-extrabold text-stone-900 text-base">Sprinkle Extra Toppings</h3>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {CAKE_BUILDER_OPTIONS.toppings.map((top) => {
                  const isSelected = selectedToppings.includes(top.id);
                  return (
                    <button
                      key={top.id}
                      onClick={() => handleToppingToggle(top.id)}
                      className={`px-4 py-2.5 rounded-2xl border transition-all cursor-pointer text-xs font-semibold flex items-center gap-1.5 ${
                        isSelected
                          ? 'bg-emerald-900 text-white border-emerald-900'
                          : 'bg-stone-50 text-stone-700 border-stone-200/80 hover:bg-stone-100/55'
                      }`}
                    >
                      <span>{top.icon}</span>
                      <span>{top.name}</span>
                      <span className={`text-[10px] font-bold px-1 py-0.5 rounded ${isSelected ? 'bg-emerald-800 text-amber-300' : 'bg-stone-200/60 text-stone-500'}`}>
                        +Rs.{top.price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 5. Custom Fondant writing */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-emerald-50 text-emerald-800 flex items-center justify-center font-bold text-xs">5</span>
                <h3 className="font-display font-extrabold text-stone-900 text-base">Write custom text on the cake (+Rs. 50)</h3>
              </div>
              <div className="relative">
                <PenTool className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                <input
                  type="text"
                  maxLength={30}
                  placeholder="e.g., Happy Birthday Ahmad! (Max 30 chars)"
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  className="w-full pl-10 pr-16 py-3 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-emerald-800"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-stone-400 font-semibold">
                  {customText.length}/30
                </span>
              </div>
            </div>

            {/* Checkout Action Button */}
            <div className="pt-4">
              <motion.button
                onClick={handleCheckout}
                animate={isOrderBouncing ? { scale: [1, 0.96, 1.02, 1] } : {}}
                transition={{ duration: 0.6 }}
                className="w-full py-4 bg-amber-500 hover:bg-amber-600 text-emerald-950 rounded-2xl font-extrabold flex items-center justify-center gap-2 cursor-pointer shadow-md text-base transition-colors duration-300"
              >
                <MessageSquare className="w-5 h-5" />
                <span>Confirm & Order Custom Cake on WhatsApp (Rs. {totalPrice})</span>
              </motion.button>
              <p className="text-center text-[10px] text-stone-500 mt-2 font-medium">
                Designing on Madina Sweets is fully optimized. Clicking will open your personal order sheet inside WhatsApp safely.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
