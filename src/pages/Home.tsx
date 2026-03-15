import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ScrollSection } from '../components/ScrollSection';
import { ArrowRight, Sparkles, Layers, PenTool } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Home = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // 3D Transforms for Hero
  const heroY = useTransform(scrollYProgress, [0, 0.2], [0, 150]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.9]);

  // 3D Transforms for Floating Cards
  const card1Y = useTransform(scrollYProgress, [0.1, 0.4], [100, -50]);
  const card1RotateX = useTransform(scrollYProgress, [0.1, 0.4], [20, 0]);
  const card1RotateY = useTransform(scrollYProgress, [0.1, 0.4], [-20, 0]);

  const card2Y = useTransform(scrollYProgress, [0.2, 0.5], [150, -20]);
  const card2RotateX = useTransform(scrollYProgress, [0.2, 0.5], [30, 0]);
  const card2RotateY = useTransform(scrollYProgress, [0.2, 0.5], [10, 0]);

  const card3Y = useTransform(scrollYProgress, [0.3, 0.6], [200, 0]);
  const card3RotateX = useTransform(scrollYProgress, [0.3, 0.6], [40, 0]);
  const card3RotateY = useTransform(scrollYProgress, [0.3, 0.6], [20, 0]);

  return (
    <div ref={containerRef} className="relative">
      {/* Hero Section */}
      <motion.section 
        style={{ y: heroY, opacity: heroOpacity, scale: heroScale }}
        className="min-h-[90vh] flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 relative overflow-hidden"
      >
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand/10 via-apple-bg to-apple-bg"></div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-8 relative"
        >
          <div className="absolute inset-0 blur-3xl bg-brand/30 rounded-full w-64 h-64 mx-auto mix-blend-multiply"></div>
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-apple-text relative z-10">
            L'Art de la <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-brand-light">
              Communication
            </span>
          </h1>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl text-apple-text-muted max-w-2xl mx-auto mb-12 font-light"
        >
          SKYSNOWA transforme vos idées en expériences visuelles inoubliables. Graphisme, identité et perfection.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link to="/services" className="px-8 py-4 rounded-full bg-brand text-white font-medium hover:bg-brand-dark transition-all hover:scale-105 shadow-lg shadow-brand/20 flex items-center justify-center gap-2">
            Découvrir nos services <ArrowRight size={18} />
          </Link>
          <Link to="/contact" className="px-8 py-4 rounded-full bg-white text-apple-text font-medium border border-gray-200 hover:border-brand/30 hover:bg-gray-50 transition-all hover:scale-105 flex items-center justify-center gap-2">
            Nous contacter
          </Link>
        </motion.div>
      </motion.section>

      {/* 3D Scrolling Features Section */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 bg-white relative z-10">
        <div className="max-w-7xl mx-auto">
          <ScrollSection className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Une approche <span className="text-brand">sur-mesure</span></h2>
            <p className="text-lg text-apple-text-muted max-w-2xl mx-auto">
              Chaque projet est unique. Nous combinons esthétique minimaliste et fonctionnalité pour créer des designs qui marquent les esprits.
            </p>
          </ScrollSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 perspective-[2000px]">
            {/* Feature Card 1 */}
            <motion.div 
              style={{ y: card1Y, rotateX: card1RotateX, rotateY: card1RotateY, transformStyle: "preserve-3d" }}
              className="bg-apple-bg rounded-3xl p-8 border border-gray-100 shadow-xl shadow-gray-200/50 hover:shadow-2xl hover:shadow-brand/10 transition-shadow duration-500"
            >
              <div className="w-14 h-14 rounded-2xl bg-brand/10 flex items-center justify-center mb-6 text-brand">
                <PenTool size={28} />
              </div>
              <h3 className="text-2xl font-semibold mb-4">Design Graphique</h3>
              <p className="text-apple-text-muted leading-relaxed">
                Création d'identités visuelles fortes, logos, et supports de communication qui reflètent l'essence de votre marque.
              </p>
            </motion.div>

            {/* Feature Card 2 */}
            <motion.div 
              style={{ y: card2Y, rotateX: card2RotateX, rotateY: card2RotateY, transformStyle: "preserve-3d" }}
              className="bg-apple-bg rounded-3xl p-8 border border-gray-100 shadow-xl shadow-gray-200/50 hover:shadow-2xl hover:shadow-brand/10 transition-shadow duration-500"
            >
              <div className="w-14 h-14 rounded-2xl bg-brand/10 flex items-center justify-center mb-6 text-brand">
                <Layers size={28} />
              </div>
              <h3 className="text-2xl font-semibold mb-4">Stratégie Digitale</h3>
              <p className="text-apple-text-muted leading-relaxed">
                Développement de votre présence en ligne avec des interfaces fluides, intuitives et esthétiquement parfaites.
              </p>
            </motion.div>

            {/* Feature Card 3 */}
            <motion.div 
              style={{ y: card3Y, rotateX: card3RotateX, rotateY: card3RotateY, transformStyle: "preserve-3d" }}
              className="bg-apple-bg rounded-3xl p-8 border border-gray-100 shadow-xl shadow-gray-200/50 hover:shadow-2xl hover:shadow-brand/10 transition-shadow duration-500"
            >
              <div className="w-14 h-14 rounded-2xl bg-brand/10 flex items-center justify-center mb-6 text-brand">
                <Sparkles size={28} />
              </div>
              <h3 className="text-2xl font-semibold mb-4">Direction Artistique</h3>
              <p className="text-apple-text-muted leading-relaxed">
                Accompagnement global pour garantir une cohérence visuelle absolue sur tous vos points de contact.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Aesthetic Showcase Section */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 bg-apple-bg overflow-hidden relative">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <ScrollSection direction="right">
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
                  L'élégance dans <br/> chaque détail.
                </h2>
                <p className="text-lg text-apple-text-muted mb-8 leading-relaxed">
                  Inspirés par la nature et la pureté des formes, nous concevons des designs qui respirent. Notre logo, symbolisant une tulipe stylisée, reflète notre engagement envers la croissance, la beauté et la simplicité.
                </p>
                <Link to="/about" className="inline-flex items-center gap-2 text-brand font-medium hover:text-brand-light transition-colors group">
                  En savoir plus sur nous 
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </ScrollSection>
            </div>
            
            <div className="lg:w-1/2 relative">
              <ScrollSection direction="left" className="relative z-10">
                <div className="aspect-square rounded-[3rem] overflow-hidden bg-gradient-to-br from-brand/20 to-brand-light/5 p-8 border border-white/50 shadow-2xl backdrop-blur-sm flex items-center justify-center relative group">
                  {/* Abstract 3D-like shapes */}
                  <motion.div 
                    animate={{ 
                      rotate: [0, 360],
                      scale: [1, 1.05, 1]
                    }}
                    transition={{ 
                      duration: 20, 
                      repeat: Infinity,
                      ease: "linear" 
                    }}
                    className="absolute inset-0 opacity-30"
                    style={{
                      backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'100%\' height=\'100%\' viewBox=\'0 0 100 100\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M50 15 C30 30, 25 60, 50 85 C75 60, 70 30, 50 15 Z\' stroke=\'%235A2A82\' stroke-width=\'1\' fill=\'none\'/%3E%3C/svg%3E")',
                      backgroundSize: '50%',
                      backgroundPosition: 'center',
                      backgroundRepeat: 'no-repeat'
                    }}
                  />
                  <img 
                    src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop" 
                    alt="Abstract Design" 
                    className="w-full h-full object-cover rounded-[2rem] shadow-inner transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </ScrollSection>
              
              {/* Decorative floating elements */}
              <motion.div 
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-10 -right-10 w-32 h-32 bg-brand/10 rounded-full blur-2xl"
              />
              <motion.div 
                animate={{ y: [0, 30, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-10 -left-10 w-40 h-40 bg-brand-light/10 rounded-full blur-2xl"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
