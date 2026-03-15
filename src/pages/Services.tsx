import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ScrollSection } from '../components/ScrollSection';
import { ArrowUpRight, X } from 'lucide-react';

const projects = [
  {
    id: "p1",
    title: "Identité Visuelle",
    client: "Maison de Couture",
    image: "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?q=80&w=2194&auto=format&fit=crop",
    colSpan: "md:col-span-2",
    description: "Une refonte complète de l'identité visuelle pour une maison de couture prestigieuse. Nous avons travaillé sur l'élégance et le minimalisme pour refléter le positionnement haut de gamme de la marque.",
    tags: ["Branding", "Logo", "Print"]
  },
  {
    id: "p2",
    title: "Web Design",
    client: "Studio d'Architecture",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop",
    colSpan: "md:col-span-1",
    description: "Création d'une vitrine digitale immersive mettant en valeur les réalisations architecturales du studio. L'accent a été mis sur les espaces blancs et la typographie.",
    tags: ["UI/UX", "Web", "Motion"]
  },
  {
    id: "p3",
    title: "Campagne Digitale",
    client: "Marque Cosmétique",
    image: "https://images.unsplash.com/photo-1596462502278-27bf85033e5a?q=80&w=2071&auto=format&fit=crop",
    colSpan: "md:col-span-1",
    description: "Direction artistique et production visuelle pour le lancement d'une nouvelle gamme de soins naturels. Des visuels doux, organiques et épurés.",
    tags: ["Social Media", "Direction Artistique"]
  },
  {
    id: "p4",
    title: "Packaging",
    client: "Café Artisanal",
    image: "https://images.unsplash.com/photo-1559525839-b184a4d698c7?q=80&w=2071&auto=format&fit=crop",
    colSpan: "md:col-span-2",
    description: "Design de packaging éco-responsable pour un torréfacteur local. L'objectif était de transmettre l'authenticité et la qualité du produit à travers des matériaux bruts.",
    tags: ["Packaging", "Illustration", "Print"]
  },
];

export const Services = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // Prevent scrolling when modal is open
  useEffect(() => {
    if (selectedId) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => { document.body.style.overflow = 'auto'; };
  }, [selectedId]);

  const selectedProject = projects.find(p => p.id === selectedId);

  return (
    <div className="min-h-screen bg-apple-bg pt-20 pb-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <ScrollSection className="text-center mb-24">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
            Nos <span className="text-brand">Services</span>
          </h1>
          <p className="text-xl text-apple-text-muted max-w-3xl mx-auto font-light">
            De la conception à la réalisation, nous donnons vie à vos idées avec précision et élégance.
          </p>
        </ScrollSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
          {['Identité de Marque', 'Design Digital', 'Stratégie de Contenu'].map((service, index) => (
            <ScrollSection key={index} delay={index * 0.2} direction="up" className="bg-white rounded-3xl p-8 border border-gray-100 shadow-lg hover:shadow-xl transition-shadow">
              <h3 className="text-2xl font-semibold mb-4 text-brand">{service}</h3>
              <p className="text-apple-text-muted leading-relaxed">
                Une approche holistique pour créer des expériences cohérentes et mémorables. Nous sculptons chaque détail pour qu'il serve votre objectif global.
              </p>
            </ScrollSection>
          ))}
        </div>

        <ScrollSection className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Projets Récents</h2>
          <p className="text-lg text-apple-text-muted">Cliquez sur un projet pour découvrir les détails.</p>
        </ScrollSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ScrollSection 
              key={project.id} 
              delay={index * 0.1}
              className={`group relative overflow-hidden rounded-[2rem] aspect-[4/3] cursor-pointer ${project.colSpan}`}
            >
              <motion.div 
                layoutId={`card-container-${project.id}`}
                onClick={() => setSelectedId(project.id)}
                className="w-full h-full relative"
              >
                <motion.img 
                  layoutId={`card-image-${project.id}`}
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <motion.div 
                  layoutId={`card-overlay-${project.id}`}
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8"
                >
                  <div className="flex justify-between items-end transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <div>
                      <p className="text-white/70 text-sm font-medium mb-1 uppercase tracking-wider">{project.client}</p>
                      <h3 className="text-white text-2xl font-bold">{project.title}</h3>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white hover:text-brand transition-colors">
                      <ArrowUpRight size={24} />
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </ScrollSection>
          ))}
        </div>
      </div>

      {/* Expanded Project Modal */}
      <AnimatePresence>
        {selectedId && selectedProject && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedId(null)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
            />
            <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none px-4">
              <motion.div 
                layoutId={`card-container-${selectedProject.id}`}
                className="w-full max-w-4xl bg-white rounded-[2rem] overflow-hidden shadow-2xl pointer-events-auto flex flex-col md:flex-row max-h-[90vh]"
              >
                <motion.div className="w-full md:w-1/2 h-64 md:h-auto relative">
                  <motion.img 
                    layoutId={`card-image-${selectedProject.id}`}
                    src={selectedProject.image} 
                    alt={selectedProject.title} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <motion.div layoutId={`card-overlay-${selectedProject.id}`} className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent hidden md:block" />
                </motion.div>
                
                <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col relative overflow-y-auto">
                  <button 
                    onClick={() => setSelectedId(null)}
                    className="absolute top-6 right-6 w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-200 hover:text-black transition-colors"
                  >
                    <X size={20} />
                  </button>
                  
                  <motion.p 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-brand text-sm font-semibold tracking-wider uppercase mb-2"
                  >
                    {selectedProject.client}
                  </motion.p>
                  
                  <motion.h3 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-3xl md:text-4xl font-bold mb-6"
                  >
                    {selectedProject.title}
                  </motion.h3>
                  
                  <motion.p 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="text-apple-text-muted leading-relaxed mb-8"
                  >
                    {selectedProject.description}
                  </motion.p>
                  
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="mt-auto flex flex-wrap gap-2"
                  >
                    {selectedProject.tags.map((tag, i) => (
                      <span key={i} className="px-4 py-2 bg-gray-100 text-gray-600 rounded-full text-sm font-medium">
                        {tag}
                      </span>
                    ))}
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
