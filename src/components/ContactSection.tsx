/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { STORE_INFO } from '../data';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, MessageSquare } from 'lucide-react';

export default function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General Inquiry');
  const [messageText, setMessageText] = useState('');
  const [isSent, setIsSent] = useState(false);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !messageText) return;

    // Build WhatsApp message as a secondary option, or simply visual feedback
    setIsSent(true);
    setTimeout(() => {
      // Trigger a secondary redirect to WhatsApp with query details for seamless contact!
      const waMsg = `Assalamu Alaikum Madina Sweets!\nInquiry from website:\n\n*Name:* ${name}\n*Category:* ${subject}\n*Message:* ${messageText}`;
      const encoded = encodeURIComponent(waMsg);
      window.open(`https://wa.me/${STORE_INFO.whatsapp}?text=${encoded}`, '_blank');
      
      setName('');
      setEmail('');
      setMessageText('');
      setIsSent(false);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-stone-100 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-50/50 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs bg-emerald-100 text-emerald-900 border border-emerald-200 px-3 py-1 rounded-full uppercase tracking-wider font-bold">
            Get In Touch
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-stone-900">
            Visit Us in Sargodha
          </h2>
          <p className="font-urdu text-2xl text-amber-600 font-bold leading-normal">
            ہم سے رابطہ کریں یا تشریف لائیں
          </p>
          <p className="text-stone-600 text-base">
            Located conveniently on Mushaf Ali Mir Road in Noor Colony, Sargodha. Drop by for fresh cakes, traditional sweets, pastries, and exceptional service.
          </p>
        </div>

        {/* Contact info, Form & Map grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mt-8">
          
          {/* Left Block: Contact Cards */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Quick Cards */}
            <div className="bg-white rounded-3xl border border-stone-200 shadow-sm p-6 space-y-6">
              
              {/* Address */}
              <div className="flex gap-4">
                <div className="p-3 bg-emerald-50 text-emerald-900 rounded-2xl shrink-0 h-fit">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-extrabold text-stone-800 text-sm">Store Address</h4>
                  <p className="text-stone-600 text-xs mt-1 leading-relaxed font-medium">
                    {STORE_INFO.address}
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex gap-4">
                <div className="p-3 bg-emerald-50 text-emerald-900 rounded-2xl shrink-0 h-fit">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-extrabold text-stone-800 text-sm">Opening Hours</h4>
                  <p className="text-stone-600 text-xs mt-1 leading-relaxed font-medium">
                    {STORE_INFO.hours}
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4">
                <div className="p-3 bg-emerald-50 text-emerald-900 rounded-2xl shrink-0 h-fit">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-extrabold text-stone-800 text-sm">Call/WhatsApp Support</h4>
                  <p className="text-stone-600 text-xs mt-1 font-semibold">
                    {STORE_INFO.phone}
                  </p>
                  <a
                    href={`https://wa.me/${STORE_INFO.whatsapp}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-emerald-800 font-bold hover:underline mt-1.5 flex items-center gap-1 cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Open WhatsApp Chat
                  </a>
                </div>
              </div>

            </div>

            {/* Quick Map embed wrapper */}
            <div className="bg-white border border-stone-200 rounded-3xl overflow-hidden shadow-sm h-64 relative group">
              <iframe
                title="Madina Sweets Sargodha Map"
                src={STORE_INFO.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full grayscale-[15%] group-hover:grayscale-0 transition-all duration-300"
              ></iframe>
            </div>

          </div>

          {/* Right Block: Interactive Inquiry Form */}
          <div className="lg:col-span-8 bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 shadow-sm">
            <h3 className="font-display font-extrabold text-stone-900 text-lg mb-6">
              Send us a direct Message or Reservation inquiry
            </h3>

            {isSent ? (
              <div className="py-16 text-center space-y-4">
                <CheckCircle2 className="w-16 h-16 text-emerald-600 mx-auto animate-bounce" />
                <h4 className="font-display font-bold text-lg text-stone-800">Message Prepared!</h4>
                <p className="text-stone-500 text-sm max-w-md mx-auto">
                  Redirecting to WhatsApp to send your inquiry seamlessly to Madina Sweets. Thank you for contacting us!
                </p>
              </div>
            ) : (
              <form onSubmit={handleSendMessage} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-stone-600 block">Your Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ahmad Malik"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-emerald-800"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-stone-600 block">Your Email (Optional)</label>
                    <input
                      type="email"
                      placeholder="ahmad@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-emerald-800"
                    />
                  </div>
                </div>

                {/* Subject Selector */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-stone-600 block">Message Subject</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {['General Inquiry', 'Cake Booking 🎂', 'Mithai Order 🍬', 'Party Catering'].map((sub) => (
                      <button
                        key={sub}
                        type="button"
                        onClick={() => setSubject(sub)}
                        className={`p-2.5 rounded-xl text-xs font-semibold border cursor-pointer text-center transition-all ${
                          subject === sub
                            ? 'bg-emerald-950 text-white border-emerald-950'
                            : 'bg-stone-50 text-stone-600 border-stone-200/50 hover:bg-stone-100'
                        }`}
                      >
                        {sub}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-stone-600 block">Detailed Message *</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Describe your requirement, customized decoration idea, or catering inquiry..."
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-emerald-800"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full py-4 bg-emerald-900 hover:bg-emerald-950 text-white font-bold rounded-xl text-sm shadow-md flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <Send className="w-4 h-4 text-amber-400" />
                  <span>Send Message via WhatsApp Support</span>
                </button>
              </form>
            )}

          </div>

        </div>
      </div>
    </section>
  );
}
