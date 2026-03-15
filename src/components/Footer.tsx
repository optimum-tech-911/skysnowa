import React from 'react';
import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { Instagram, Mail, MapPin, Phone } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-apple-surface border-t border-gray-200/50 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <Logo className="w-10 h-10 text-brand" />
              <span className="font-bold text-2xl tracking-tighter text-apple-text">SKYSNOWA</span>
            </Link>
            <p className="text-apple-text-muted text-sm leading-relaxed max-w-sm mb-6">
              Graphisme et Communication. Nous créons des expériences visuelles uniques et mémorables pour votre marque.
            </p>
            <div className="flex space-x-4">
              <a href="mailto:Skysnowa@gmail.com" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-apple-text hover:bg-brand hover:text-white transition-colors">
                <Mail size={18} />
              </a>
              <a href="tel:0671563577" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-apple-text hover:bg-brand hover:text-white transition-colors">
                <Phone size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-apple-text hover:bg-brand hover:text-white transition-colors">
                <Instagram size={18} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-apple-text mb-4">Navigation</h3>
            <ul className="space-y-3">
              <li><Link to="/" className="text-apple-text-muted hover:text-brand transition-colors text-sm">Accueil</Link></li>
              <li><Link to="/about" className="text-apple-text-muted hover:text-brand transition-colors text-sm">À Propos</Link></li>
              <li><Link to="/services" className="text-apple-text-muted hover:text-brand transition-colors text-sm">Nos Services</Link></li>
              <li><Link to="/reservation" className="text-apple-text-muted hover:text-brand transition-colors text-sm">Réservation</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-apple-text mb-4">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-apple-text-muted">
                <MapPin size={18} className="text-brand shrink-0 mt-0.5" />
                <span>Hérault, France</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-apple-text-muted">
                <Phone size={18} className="text-brand shrink-0" />
                <span>06 71 56 35 77</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-apple-text-muted">
                <Mail size={18} className="text-brand shrink-0" />
                <span>Skysnowa@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-200/50 flex flex-col md:flex-row items-center justify-between">
          <p className="text-apple-text-muted text-xs">
            © {new Date().getFullYear()} SKYSNOWA. Tous droits réservés.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/admin" className="text-apple-text-muted hover:text-brand transition-colors text-xs">Admin Panel</Link>
            <Link to="/client" className="text-apple-text-muted hover:text-brand transition-colors text-xs">Espace Client</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
