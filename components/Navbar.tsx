"use client";

import React, { useState, useEffect } from 'react';
import { Menu, X, Download, ChevronLeft } from 'lucide-react';
import { ThemeToggle } from './ui/ThemeToggle';
import { PERSONAL_INFO } from '../constants';

interface NavbarProps {
  onNavigateHome?: () => void;
  onNavigateBlog?: () => void;
  isDetailsPage?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigateHome, onNavigateBlog, isDetailsPage = false }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setIsMobileOpen(false);

    // If we are on the details page, clicking a link should go home first
    if (isDetailsPage && onNavigateHome) {
      onNavigateHome();
      // Small timeout to allow state change before hash scroll
      setTimeout(() => {
        const element = document.querySelector(href);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      // Normal hash scroll behavior
      const element = document.querySelector(href);
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { name: 'Work', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Blog', href: '#blog' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${
          isScrolled || isMobileOpen
            ? 'glass-nav border-zinc-200/50 dark:border-white/10 bg-white/70 dark:bg-black/70'
            : 'bg-transparent border-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 md:h-16">
            
            <div className="flex items-center gap-4">
              {isDetailsPage && (
                <button 
                  onClick={onNavigateHome}
                  className="p-2 -ml-2 rounded-full hover:bg-zinc-100 dark:hover:bg-white/10 text-zinc-900 dark:text-white transition-colors"
                >
                  <ChevronLeft size={24} />
                </button>
              )}
              
              {/* Logo */}
              <a 
                href="#" 
                onClick={(e) => { e.preventDefault(); if(onNavigateHome) onNavigateHome(); }}
                className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-white z-50 relative transition-colors"
              >
                Samouh<span className="text-apple-blue">.</span>
              </a>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-6">
              {!isDetailsPage && (
                <div className="flex space-x-6 text-xs font-medium tracking-wide text-zinc-500 dark:text-zinc-400">
                  {navLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className="hover:text-zinc-900 dark:hover:text-white transition-colors duration-200 cursor-pointer"
                    >
                      {link.name}
                    </a>
                  ))}
                </div>
              )}
              
              {/* Divider */}
              <div className="h-6 w-px bg-zinc-200 dark:bg-white/10"></div>
              
              {/* CV Button */}
              <a
                href={PERSONAL_INFO.resume}
                download
                className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-zinc-900 hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200 rounded-full transition-all shadow-sm hover:shadow-md"
              >
                <Download size={14} />
                <span>CV</span>
              </a>

              {/* Theme Toggle */}
              <ThemeToggle />
            </div>

            {/* Mobile Toggle */}
            <button
              className="md:hidden text-zinc-900 dark:text-white z-50 relative p-2 focus:outline-none transition-colors"
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              aria-label="Toggle menu"
            >
              {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Nav Overlay */}
      <div
        className={`fixed inset-0 bg-white/95 dark:bg-black/95 backdrop-blur-2xl z-40 flex flex-col items-center justify-center space-y-8 transition-all duration-500 ${
          isMobileOpen ? 'opacity-100 pointer-events-auto translate-y-0' : 'opacity-0 pointer-events-none -translate-y-10'
        }`}
      >
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="text-3xl font-medium text-zinc-900 dark:text-white hover:text-apple-blue transition-colors duration-300 cursor-pointer"
            onClick={(e) => handleNavClick(e, link.href)}
          >
            {link.name}
          </a>
        ))}
        
        <a
           href={PERSONAL_INFO.resume}
           download
           className="flex items-center gap-2 px-6 py-3 text-lg font-medium text-white bg-zinc-900 dark:bg-white dark:text-black rounded-full"
        >
           <Download size={20} />
           <span>Download CV</span>
        </a>

        <div className="pt-8">
          <ThemeToggle className="scale-125" />
        </div>
      </div>
    </>
  );
};