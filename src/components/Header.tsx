/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Menu, X, Store, Clock, Phone } from 'lucide-react';
import { STORE_INFO } from '../data';

interface HeaderProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export default function Header({ activeSection, setActiveSection }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpenNow, setIsOpenNow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);

    // Calculate if open now based on Pakistan local time (PKT: UTC+5)
    // The listing says opens at 8:00 PM. Let's make a beautiful dynamic display.
    const checkOpenStatus = () => {
      // Get current hour in local time or simple mock representation
      const currentHour = new Date().getHours();
      // Suppose it is open between 8:00 PM (20) and 12:00 AM (24) or 1 AM (1)
      setIsOpenNow(currentHour >= 20 || currentHour < 1);
    };

    checkOpenStatus();
    const interval = setInterval(checkOpenStatus, 60000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(interval);
    };
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'products', label: 'Our Sweets & Cakes' },
    { id: 'builder', label: 'Design a Cake 🎂' },
    { id: 'recommender', label: 'Sweet Recommender' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'contact', label: 'Find Us' }
  ];

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      id="app-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-emerald-900/95 backdrop-blur-md shadow-md py-3 text-white'
          : 'bg-gradient-to-b from-emerald-950/80 to-transparent py-5 text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Brand */}
          <div
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => handleNavClick('home')}
          >
            <div className="p-2.5 bg-amber-500 rounded-xl shadow-lg group-hover:bg-amber-400 transition-colors duration-300">
              <Store className="w-6 h-6 text-emerald-950" />
            </div>
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-display font-bold text-2xl tracking-tight text-white">
                  Madina Sweets
                </span>
                <span className="font-urdu font-semibold text-lg text-amber-400 leading-none">
                  مدینہ مٹھائیاں
                </span>
              </div>
              <p className="text-[10px] text-emerald-100 tracking-wider uppercase font-medium">
                Noor Colony, Sargodha
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeSection === item.id
                    ? 'bg-amber-500 text-emerald-950 shadow-sm'
                    : 'text-emerald-100 hover:bg-emerald-800/60 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Header Actions */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Open Badging */}
            <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-950/50 border border-emerald-800 rounded-full text-xs">
              <span className={`w-2 h-2 rounded-full ${isOpenNow ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`}></span>
              <span className="text-emerald-200 font-medium">
                {isOpenNow ? 'Open Now (Takeout Available)' : 'Opens at 8:00 PM'}
              </span>
            </div>

            <a
              href={`tel:${STORE_INFO.phone}`}
              className="flex items-center gap-1.5 px-4 py-2 bg-amber-500 hover:bg-amber-400 text-emerald-950 rounded-xl text-sm font-semibold transition-colors duration-300 shadow-md"
            >
              <Phone className="w-4 h-4" />
              Call Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-3 md:hidden">
            {/* Status light for mobile */}
            <div className="flex items-center gap-1 px-2.5 py-0.5 bg-emerald-950/60 border border-emerald-800 rounded-full text-[10px]">
              <span className={`w-1.5 h-1.5 rounded-full ${isOpenNow ? 'bg-emerald-400' : 'bg-amber-400'}`}></span>
              <span className="text-emerald-200 font-medium">
                {isOpenNow ? 'Open' : '8:00 PM'}
              </span>
            </div>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-lg bg-emerald-800/60 text-emerald-100 hover:bg-emerald-800 hover:text-white transition-colors"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMenuOpen && (
        <div className="md:hidden bg-emerald-900 border-t border-emerald-800 shadow-xl px-4 py-4 space-y-3 animate-fade-in">
          <div className="space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-all ${
                  activeSection === item.id
                    ? 'bg-amber-500 text-emerald-950 font-bold'
                    : 'text-emerald-100 hover:bg-emerald-800 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="pt-4 border-t border-emerald-800 flex flex-col gap-3">
            <div className="flex items-center gap-2 text-xs text-emerald-200 px-4">
              <Clock className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{STORE_INFO.hours}</span>
            </div>
            <a
              href={`tel:${STORE_INFO.phone}`}
              className="flex items-center justify-center gap-2 w-full py-3 bg-amber-500 text-emerald-950 font-bold rounded-xl shadow-md"
            >
              <Phone className="w-4 h-4" />
              Call Madina Sweets
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
