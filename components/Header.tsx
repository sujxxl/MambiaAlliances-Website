import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    
    // Check initial scroll position
    handleScroll();
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Our Team', href: '#team' },
    { name: 'Contact', href: '#contact' },
  ];

  // Determine header background
  const headerBgClass = isScrolled || mobileMenuOpen 
    ? 'bg-navy-900 shadow-lg py-3' 
    : 'bg-transparent py-6';

  return (
    <header 
      className={`fixed w-full z-50 transition-all duration-300 ${headerBgClass}`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a href="#home" className="flex flex-col group" onClick={() => setMobileMenuOpen(false)}>
          <span className="font-serif text-2xl font-bold tracking-tight text-white">
            MAMBIA <span className="text-gold-500">ALLIANCES</span>
          </span>
          <span className="text-[0.65rem] uppercase tracking-[0.2em] opacity-80 text-gray-300">
            Legal Consultants
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm font-medium uppercase tracking-wide transition-colors duration-200 hover:text-gold-500 ${
                isScrolled ? 'text-gray-200' : 'text-white'
              }`}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact" 
            className="px-5 py-2 text-sm font-medium bg-gold-600 text-white hover:bg-gold-700 transition-colors uppercase tracking-wider"
          >
            Consultation
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-white p-1"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-navy-900 shadow-xl py-6 px-6 flex flex-col space-y-4 border-t border-navy-800 animate-in slide-in-from-top-2 duration-200">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-gray-200 hover:text-gold-500 font-medium py-3 border-b border-navy-800 transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact" 
            className="w-full text-center px-5 py-4 text-sm font-medium bg-gold-600 text-white hover:bg-gold-700 transition-colors uppercase tracking-wider mt-2 rounded-sm"
            onClick={() => setMobileMenuOpen(false)}
          >
            Request Consultation
          </a>
        </div>
      )}
    </header>
  );
};

export default Header;