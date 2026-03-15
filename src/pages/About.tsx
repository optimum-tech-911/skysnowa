import React from 'react';
import { motion } from 'framer-motion';
import { ScrollSection } from '../components/ScrollSection';
import { Logo } from '../components/Logo';

export const About = () => {
  return (
    <div className="min-h-screen bg-apple-bg pt-20 pb-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <ScrollSection className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="inline-block mb-6"
          >
            <Logo className="w-24 h-24 text-brand mx-auto" />
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
            L'Histoire de <span className="text-brand">SKYSNOWA</span>
          </h1>
          <p className="text-xl text-apple-text-muted max-w-3xl mx-auto font-light leading-relaxed">
            Née de la passion pour le design pur et la communication impactante, notre agence transforme les visions en réalités visuelles.
          </p>
        </ScrollSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-32">
          <ScrollSection direction="right">
            <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl relative group">
              <img 
                src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop" 
                alt="Notre Studio" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
            </div>
          </ScrollSection>

          <ScrollSection direction="left">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Notre Philosophie</h2>
            <p className="text-lg text-apple-text-muted mb-6 leading-relaxed">
              Nous croyons que le design n'est pas seulement ce à quoi les choses ressemblent, mais comment elles fonctionnent. Chez SKYSNOWA, chaque ligne, chaque couleur et chaque espace a une raison d'être.
            </p>
            <p className="text-lg text-apple-text-muted leading-relaxed">
              Inspirés par la nature, symbolisée par notre tulipe, nous visons l'éclosion de votre marque à travers une communication authentique et un graphisme intemporel.
            </p>
          </ScrollSection>
        </div>

        <ScrollSection className="bg-white rounded-[3rem] p-12 md:p-24 shadow-xl border border-gray-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="relative z-10 text-center max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold mb-8">Notre Mission</h2>
            <p className="text-xl md:text-2xl text-apple-text-muted font-light leading-relaxed italic">
              "Élever la communication visuelle au rang d'art, en créant des identités qui résonnent, inspirent et perdurent."
            </p>
          </div>
        </ScrollSection>
      </div>
    </div>
  );
};
