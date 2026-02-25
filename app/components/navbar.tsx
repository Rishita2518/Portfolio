'use client';

import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-white/80 backdrop-blur-lg shadow-lg border-b border-pink-100' 
        : 'bg-gradient-to-r from-[#F57799] to-[#FB9B8F]'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <a href="#home" className={`text-2xl font-display font-bold transition-colors ${
              scrolled ? 'text-[#F57799]' : 'text-white'
            }`}>
              Rishita
            </a>
          </div>
          <div className="hidden md:block">
            <div className="flex items-center space-x-6">
              <a href="#home" className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${
                scrolled 
                  ? 'text-gray-700 hover:text-[#F57799] hover:bg-pink-50' 
                  : 'text-white hover:bg-white/20'
              }`}>
                Home
              </a>
              <a href="#about" className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${
                scrolled 
                  ? 'text-gray-700 hover:text-[#F57799] hover:bg-pink-50' 
                  : 'text-white hover:bg-white/20'
              }`}>
                About
              </a>
              <a href="#projects" className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${
                scrolled 
                  ? 'text-gray-700 hover:text-[#F57799] hover:bg-pink-50' 
                  : 'text-white hover:bg-white/20'
              }`}>
                Projects
              </a>
              <a href="#experience" className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${
                scrolled 
                  ? 'text-gray-700 hover:text-[#F57799] hover:bg-pink-50' 
                  : 'text-white hover:bg-white/20'
              }`}>
                Experience
              </a>
              <a href="#contact" className="bg-white text-[#F57799] px-6 py-2 rounded-full text-sm font-bold hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300">
                Contact Me
              </a>
            </div>
          </div>
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`inline-flex items-center justify-center p-2 rounded-lg transition-colors ${
                scrolled 
                  ? 'text-gray-700 hover:bg-pink-50' 
                  : 'text-white hover:bg-white/20'
              }`}
            >
              <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden backdrop-blur-lg bg-white/95 border-t border-pink-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#home" className="text-gray-700 hover:text-[#F57799] hover:bg-pink-50 block px-3 py-2 rounded-lg text-base font-semibold transition-all">
              Home
            </a>
            <a href="#about" className="text-gray-700 hover:text-[#F57799] hover:bg-pink-50 block px-3 py-2 rounded-lg text-base font-semibold transition-all">
              About
            </a>
            <a href="#projects" className="text-gray-700 hover:text-[#F57799] hover:bg-pink-50 block px-3 py-2 rounded-lg text-base font-semibold transition-all">
              Projects
            </a>
            <a href="#experience" className="text-gray-700 hover:text-[#F57799] hover:bg-pink-50 block px-3 py-2 rounded-lg text-base font-semibold transition-all">
              Experience
            </a>
            <a href="#contact" className="bg-gradient-to-r from-[#F57799] to-[#FB9B8F] text-white block px-3 py-2 rounded-lg text-base font-bold hover:shadow-lg transition-all">
              Contact Me
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
