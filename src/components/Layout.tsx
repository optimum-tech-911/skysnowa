import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { motion } from 'framer-motion';

export const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-apple-bg text-apple-text selection:bg-brand selection:text-white">
      <Navbar />
      <motion.main 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.5 }}
        className="flex-grow pt-24"
      >
        <Outlet />
      </motion.main>
      <Footer />
    </div>
  );
};
