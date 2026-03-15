import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ScrollSection } from '../components/ScrollSection';
import { Settings, Users, Calendar, Mail, FileText, CheckCircle, XCircle, Clock } from 'lucide-react';

export const Admin = () => {
  const [activeTab, setActiveTab] = useState('reservations');

  const tabs = [
    { id: 'reservations', label: 'Réservations', icon: <Calendar size={18} /> },
    { id: 'messages', label: 'Messages', icon: <Mail size={18} /> },
    { id: 'clients', label: 'Clients', icon: <Users size={18} /> },
    { id: 'projects', label: 'Projets', icon: <FileText size={18} /> },
    { id: 'settings', label: 'Paramètres', icon: <Settings size={18} /> },
  ];

  return (
    <div className="min-h-screen bg-apple-bg pt-20 pb-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <ScrollSection className="mb-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h1 className="text-4xl font-bold tracking-tight mb-2">Panneau d'Administration</h1>
            <p className="text-apple-text-muted">Gérez vos réservations, clients et projets.</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="px-4 py-2 rounded-full bg-green-100 text-green-700 text-sm font-medium flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500"></span> En ligne
            </span>
            <button className="px-6 py-2 rounded-full bg-apple-text text-white hover:bg-black transition-colors text-sm font-medium">
              Déconnexion
            </button>
          </div>
        </ScrollSection>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <ScrollSection delay={0.1} className="bg-white rounded-[2rem] p-6 border border-gray-100 shadow-xl sticky top-32">
              <nav className="space-y-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm font-medium ${
                      activeTab === tab.id
                        ? 'bg-brand text-white shadow-md shadow-brand/20'
                        : 'text-apple-text-muted hover:bg-gray-50 hover:text-apple-text'
                    }`}
                  >
                    {tab.icon}
                    {tab.label}
                  </button>
                ))}
              </nav>
            </ScrollSection>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-3">
            <ScrollSection delay={0.2} className="bg-white rounded-[2rem] p-8 border border-gray-100 shadow-xl min-h-[600px]">
              {activeTab === 'reservations' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
                  <div className="flex justify-between items-center mb-8">
                    <h2 className="text-2xl font-bold">Réservations Récentes</h2>
                    <button className="text-brand text-sm font-medium hover:underline">Voir tout</button>
                  </div>
                  
                  <div className="space-y-4">
                    {[
                      { name: 'Jean Dupont', date: '18 Mars 2026', time: '14:30', status: 'pending', project: 'Refonte Site Web' },
                      { name: 'Marie Curie', date: '19 Mars 2026', time: '10:00', status: 'confirmed', project: 'Identité Visuelle' },
                      { name: 'Paul Martin', date: '20 Mars 2026', time: '16:00', status: 'pending', project: 'Campagne Digitale' },
                    ].map((res, i) => (
                      <div key={i} className="flex flex-col sm:flex-row items-center justify-between p-6 rounded-2xl border border-gray-100 hover:shadow-md transition-shadow bg-apple-bg/30">
                        <div className="flex items-start gap-4 mb-4 sm:mb-0">
                          <div className="w-12 h-12 rounded-full bg-brand/10 text-brand flex items-center justify-center shrink-0">
                            <Calendar size={20} />
                          </div>
                          <div>
                            <h3 className="font-semibold text-lg">{res.name}</h3>
                            <p className="text-apple-text-muted text-sm mb-1">{res.project}</p>
                            <div className="flex items-center gap-4 text-xs font-medium text-gray-500">
                              <span className="flex items-center gap-1"><Calendar size={12} /> {res.date}</span>
                              <span className="flex items-center gap-1"><Clock size={12} /> {res.time}</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                          {res.status === 'pending' ? (
                            <>
                              <button className="p-2 text-green-600 bg-green-50 hover:bg-green-100 rounded-full transition-colors" title="Confirmer">
                                <CheckCircle size={20} />
                              </button>
                              <button className="p-2 text-red-600 bg-red-50 hover:bg-red-100 rounded-full transition-colors" title="Refuser">
                                <XCircle size={20} />
                              </button>
                            </>
                          ) : (
                            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">Confirmé</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeTab !== 'reservations' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }} className="flex flex-col items-center justify-center h-[400px] text-center">
                  <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 mb-6">
                    {tabs.find(t => t.id === activeTab)?.icon}
                  </div>
                  <h2 className="text-2xl font-bold mb-2">Module en développement</h2>
                  <p className="text-apple-text-muted max-w-md">
                    Cette section du panneau d'administration sera bientôt disponible. Elle permettra de gérer les {tabs.find(t => t.id === activeTab)?.label.toLowerCase()}.
                  </p>
                </motion.div>
              )}
            </ScrollSection>
          </div>
        </div>
      </div>
    </div>
  );
};
