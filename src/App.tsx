/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import CakeBuilder from './components/CakeBuilder';
import SweetRecommender from './components/SweetRecommender';
import Testimonials from './components/Testimonials';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 selection:bg-emerald-900 selection:text-white font-sans antialiased scroll-smooth">
      {/* Dynamic Header */}
      <Header activeSection={activeSection} setActiveSection={setActiveSection} />

      {/* Main Sections */}
      <main>
        {/* Hero Banner Section */}
        <Hero setActiveSection={setActiveSection} />

        {/* Dynamic Sweet & Cake Menu */}
        <MenuSection />

        {/* Interactive Custom Cake Builder Sandbox */}
        <CakeBuilder />

        {/* Occasion-based Sweet Recommender */}
        <SweetRecommender />

        {/* Community Testimonials Wall */}
        <Testimonials />

        {/* Locate Store & Contact form */}
        <ContactSection />
      </main>

      {/* Styled Footer */}
      <Footer setActiveSection={setActiveSection} />
    </div>
  );
}

