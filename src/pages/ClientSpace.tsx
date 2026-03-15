import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ScrollSection } from '../components/ScrollSection';
import { Lock, User, FileText, Download, CheckCircle } from 'lucide-react';

export const ClientSpace = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggedIn(true);
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-apple-bg pt-20 pb-32 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <ScrollSection className="w-full max-w-md">
          <div className="bg-white rounded-[3rem] p-10 shadow-2xl border border-gray-100 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
            
            <div className="w-16 h-16 bg-brand/10 text-brand rounded-full flex items-center justify-center mx-auto mb-6 relative z-10">
              <Lock size={32} />
            </div>
            
            <h1 className="text-3xl font-bold mb-2 relative z-10">Espace Client</h1>
            <p className="text-apple-text-muted mb-8 relative z-10">Connectez-vous pour accéder à vos projets.</p>

            <form onSubmit={handleLogin} className="space-y-6 relative z-10">
              <div className="space-y-2 text-left">
                <label className="text-sm font-medium text-apple-text">Identifiant</label>
                <input 
                  type="text" 
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand focus:ring-2 focus:ring-brand/20 outline-none transition-all bg-apple-bg/50"
                  placeholder="Votre email ou ID client"
                />
              </div>
              <div className="space-y-2 text-left">
                <label className="text-sm font-medium text-apple-text">Mot de passe</label>
                <input 
                  type="password" 
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand focus:ring-2 focus:ring-brand/20 outline-none transition-all bg-apple-bg/50"
                  placeholder="••••••••"
                />
              </div>
              <button 
                type="submit"
                className="w-full py-4 rounded-xl bg-brand text-white font-medium hover:bg-brand-dark transition-colors shadow-lg shadow-brand/20"
              >
                Se connecter
              </button>
            </form>
          </div>
        </ScrollSection>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-apple-bg pt-20 pb-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <ScrollSection className="mb-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h1 className="text-4xl font-bold tracking-tight mb-2">Bonjour, Studio d'Architecture</h1>
            <p className="text-apple-text-muted">Bienvenue dans votre espace client SKYSNOWA.</p>
          </div>
          <button 
            onClick={() => setIsLoggedIn(false)}
            className="px-6 py-2 rounded-full border border-gray-200 text-apple-text hover:bg-gray-50 transition-colors text-sm font-medium"
          >
            Déconnexion
          </button>
        </ScrollSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <ScrollSection delay={0.1} className="bg-white rounded-3xl p-6 border border-gray-100 shadow-lg">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
                <FileText size={24} />
              </div>
              <div>
                <h3 className="font-semibold">Projets en cours</h3>
                <p className="text-2xl font-bold">1</p>
              </div>
            </div>
          </ScrollSection>

          <ScrollSection delay={0.2} className="bg-white rounded-3xl p-6 border border-gray-100 shadow-lg">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-green-50 text-green-600 flex items-center justify-center">
                <CheckCircle size={24} />
              </div>
              <div>
                <h3 className="font-semibold">Projets terminés</h3>
                <p className="text-2xl font-bold">3</p>
              </div>
            </div>
          </ScrollSection>

          <ScrollSection delay={0.3} className="bg-white rounded-3xl p-6 border border-gray-100 shadow-lg">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-purple-50 text-brand flex items-center justify-center">
                <User size={24} />
              </div>
              <div>
                <h3 className="font-semibold">Statut du compte</h3>
                <p className="text-brand font-medium">Actif</p>
              </div>
            </div>
          </ScrollSection>
        </div>

        <ScrollSection delay={0.4} className="bg-white rounded-[2rem] p-8 border border-gray-100 shadow-xl">
          <h2 className="text-2xl font-bold mb-6">Fichiers Récents</h2>
          <div className="space-y-4">
            {[
              { name: 'Charte_Graphique_V2.pdf', date: '15 Mars 2026', size: '4.2 MB' },
              { name: 'Logo_Pack_Final.zip', date: '10 Mars 2026', size: '12.5 MB' },
              { name: 'Maquettes_Web_Accueil.fig', date: '05 Mars 2026', size: '8.1 MB' },
            ].map((file, i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-xl hover:bg-gray-50 transition-colors border border-gray-100">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-apple-text-muted">
                    <FileText size={20} />
                  </div>
                  <div>
                    <h4 className="font-medium text-apple-text">{file.name}</h4>
                    <p className="text-xs text-apple-text-muted">{file.date} • {file.size}</p>
                  </div>
                </div>
                <button className="p-2 text-brand hover:bg-brand/10 rounded-full transition-colors">
                  <Download size={20} />
                </button>
              </div>
            ))}
          </div>
        </ScrollSection>
      </div>
    </div>
  );
};
