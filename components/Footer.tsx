import React from 'react';
import { ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-navy-950 text-white border-t border-navy-900">
      <div className="container mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <div className="mb-6 md:mb-0 text-center md:text-left">
            <span className="font-serif text-2xl font-bold tracking-tight">
              MAMBIA <span className="text-gold-600">ALLIANCES</span>
            </span>
            <p className="text-xs text-gray-500 mt-2 uppercase tracking-widest">Strategic Counsel. Trusted Advocacy.</p>
          </div>
          
          <div className="flex space-x-6 text-sm text-gray-400">
            <a href="#home" className="hover:text-gold-500 transition-colors">Home</a>
            <a href="#about" className="hover:text-gold-500 transition-colors">About</a>
            <a href="#team" className="hover:text-gold-500 transition-colors">Team</a>
            <a href="#contact" className="hover:text-gold-500 transition-colors">Contact</a>
          </div>
        </div>

        <div className="border-t border-navy-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs text-center md:text-left max-w-xl">
            Disclaimer: The information provided on this website is for general informational purposes only and does not constitute legal advice. No attorney-client relationship is formed by the use of this site or by contacting us through it.
          </p>
          
          <div className="flex items-center gap-4">
            <p className="text-gray-600 text-sm">
              &copy; {new Date().getFullYear()} Mambia Alliances.
            </p>
            <button 
              onClick={scrollToTop}
              className="bg-navy-800 p-2 rounded hover:bg-gold-600 transition-colors text-white"
              aria-label="Scroll to top"
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;