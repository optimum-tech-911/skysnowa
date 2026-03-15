import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ScrollSection } from '../components/ScrollSection';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

export const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const inputVariants = {
    idle: { scale: 1, boxShadow: "0px 0px 0px rgba(0,0,0,0)", backgroundColor: "rgba(251, 251, 253, 0.5)" },
    focused: { scale: 1.02, boxShadow: "0px 4px 20px rgba(90, 42, 130, 0.08)", backgroundColor: "rgba(255, 255, 255, 1)" }
  };

  return (
    <div className="min-h-screen bg-apple-bg pt-20 pb-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <ScrollSection className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
            Contactez <span className="text-brand">Nous</span>
          </h1>
          <p className="text-xl text-apple-text-muted max-w-2xl mx-auto font-light">
            Une question, un projet ? N'hésitez pas à nous écrire.
          </p>
        </ScrollSection>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-8">
            <ScrollSection delay={0.1} className="bg-white rounded-3xl p-8 border border-gray-100 shadow-lg flex items-start gap-4 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 rounded-full bg-brand/10 flex items-center justify-center text-brand shrink-0">
                <Mail size={24} />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Email</h3>
                <p className="text-apple-text-muted">Skysnowa@gmail.com</p>
              </div>
            </ScrollSection>

            <ScrollSection delay={0.2} className="bg-white rounded-3xl p-8 border border-gray-100 shadow-lg flex items-start gap-4 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 rounded-full bg-brand/10 flex items-center justify-center text-brand shrink-0">
                <Phone size={24} />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Téléphone</h3>
                <p className="text-apple-text-muted">06 71 56 35 77</p>
              </div>
            </ScrollSection>

            <ScrollSection delay={0.3} className="bg-white rounded-3xl p-8 border border-gray-100 shadow-lg flex items-start gap-4 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 rounded-full bg-brand/10 flex items-center justify-center text-brand shrink-0">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Localisation</h3>
                <p className="text-apple-text-muted">Hérault, France</p>
              </div>
            </ScrollSection>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <ScrollSection delay={0.4} className="bg-white rounded-[3rem] p-8 md:p-12 shadow-2xl border border-gray-100 h-full relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
              
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: -20 }}
                    transition={{ type: "spring", damping: 25, stiffness: 200 }}
                    className="h-full flex flex-col items-center justify-center text-center py-20 relative z-10"
                  >
                    <motion.div 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: "spring", damping: 15 }}
                      className="w-24 h-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6"
                    >
                      <CheckCircle2 size={48} />
                    </motion.div>
                    <h2 className="text-3xl font-bold mb-4">Message envoyé !</h2>
                    <p className="text-apple-text-muted text-lg">Nous vous répondrons dans les plus brefs délais.</p>
                  </motion.div>
                ) : (
                  <motion.form 
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit} 
                    className="space-y-6 relative z-10"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-apple-text ml-1">Nom complet</label>
                        <motion.input 
                          type="text" 
                          required
                          variants={inputVariants}
                          initial="idle"
                          animate={focusedField === 'name' ? 'focused' : 'idle'}
                          onFocus={() => setFocusedField('name')}
                          onBlur={() => setFocusedField(null)}
                          className="w-full px-5 py-4 rounded-2xl border border-gray-200 focus:border-brand outline-none transition-colors"
                          placeholder="Jean Dupont"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-apple-text ml-1">Email</label>
                        <motion.input 
                          type="email" 
                          required
                          variants={inputVariants}
                          initial="idle"
                          animate={focusedField === 'email' ? 'focused' : 'idle'}
                          onFocus={() => setFocusedField('email')}
                          onBlur={() => setFocusedField(null)}
                          className="w-full px-5 py-4 rounded-2xl border border-gray-200 focus:border-brand outline-none transition-colors"
                          placeholder="jean@exemple.com"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-apple-text ml-1">Sujet</label>
                      <motion.input 
                        type="text" 
                        required
                        variants={inputVariants}
                        initial="idle"
                        animate={focusedField === 'subject' ? 'focused' : 'idle'}
                        onFocus={() => setFocusedField('subject')}
                        onBlur={() => setFocusedField(null)}
                        className="w-full px-5 py-4 rounded-2xl border border-gray-200 focus:border-brand outline-none transition-colors"
                        placeholder="Demande de devis"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-apple-text ml-1">Message</label>
                      <motion.textarea 
                        rows={5}
                        required
                        variants={inputVariants}
                        initial="idle"
                        animate={focusedField === 'message' ? 'focused' : 'idle'}
                        onFocus={() => setFocusedField('message')}
                        onBlur={() => setFocusedField(null)}
                        className="w-full px-5 py-4 rounded-2xl border border-gray-200 focus:border-brand outline-none transition-colors resize-none"
                        placeholder="Comment pouvons-nous vous aider ?"
                      ></motion.textarea>
                    </div>

                    <motion.button 
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="w-full py-4 rounded-2xl bg-brand text-white font-medium hover:bg-brand-dark transition-colors shadow-lg shadow-brand/20 flex items-center justify-center gap-2 mt-4"
                    >
                      Envoyer le message <Send size={18} />
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </ScrollSection>
          </div>
        </div>
      </div>
    </div>
  );
};
