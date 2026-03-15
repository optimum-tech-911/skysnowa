import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ScrollSection } from '../components/ScrollSection';
import { Calendar, Clock, User, Mail, MessageSquare } from 'lucide-react';

export const Reservation = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="min-h-screen bg-apple-bg pt-20 pb-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <ScrollSection className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
            Prendre un <span className="text-brand">Rendez-vous</span>
          </h1>
          <p className="text-xl text-apple-text-muted max-w-2xl mx-auto font-light">
            Discutons de votre projet. Réservez un créneau pour une consultation initiale.
          </p>
        </ScrollSection>

        <ScrollSection className="bg-white rounded-[3rem] p-8 md:p-16 shadow-2xl border border-gray-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          
          {submitted ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-20"
            >
              <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              </div>
              <h2 className="text-3xl font-bold mb-4">Demande envoyée !</h2>
              <p className="text-apple-text-muted text-lg">Nous vous contacterons très prochainement pour confirmer votre rendez-vous.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-apple-text flex items-center gap-2">
                    <User size={16} className="text-brand" /> Nom complet
                  </label>
                  <input 
                    type="text" 
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand focus:ring-2 focus:ring-brand/20 outline-none transition-all bg-apple-bg/50"
                    placeholder="Jean Dupont"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-apple-text flex items-center gap-2">
                    <Mail size={16} className="text-brand" /> Email
                  </label>
                  <input 
                    type="email" 
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand focus:ring-2 focus:ring-brand/20 outline-none transition-all bg-apple-bg/50"
                    placeholder="jean@exemple.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-apple-text flex items-center gap-2">
                    <Calendar size={16} className="text-brand" /> Date souhaitée
                  </label>
                  <input 
                    type="date" 
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand focus:ring-2 focus:ring-brand/20 outline-none transition-all bg-apple-bg/50"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-apple-text flex items-center gap-2">
                    <Clock size={16} className="text-brand" /> Heure souhaitée
                  </label>
                  <input 
                    type="time" 
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand focus:ring-2 focus:ring-brand/20 outline-none transition-all bg-apple-bg/50"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-apple-text flex items-center gap-2">
                  <MessageSquare size={16} className="text-brand" /> Sujet du projet
                </label>
                <textarea 
                  rows={4}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand focus:ring-2 focus:ring-brand/20 outline-none transition-all bg-apple-bg/50 resize-none"
                  placeholder="Décrivez brièvement votre besoin..."
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full py-4 rounded-xl bg-brand text-white font-medium hover:bg-brand-dark transition-colors shadow-lg shadow-brand/20"
              >
                Confirmer la réservation
              </button>
            </form>
          )}
        </ScrollSection>
      </div>
    </div>
  );
};
