import React from 'react';
import Button from './ui/Button';
import { ArrowRight, Scale } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
          alt="Law Firm Library" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-navy-950/80 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-transparent to-transparent"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 relative z-10 text-center md:text-left pt-20">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 border border-gold-600/50 rounded-full bg-navy-900/40 backdrop-blur-sm">
             <Scale size={14} className="text-gold-500" />
             <span className="text-gold-400 text-xs font-semibold tracking-wider uppercase">Excellence in Indian Law</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 leading-tight">
            Strategic Counsel. <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-600">
              Trusted Advocacy.
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-300 mb-10 font-light leading-relaxed max-w-2xl border-l-4 border-gold-600 pl-6">
            Mambia Alliances is a professional law firm committed to delivering clear, ethical, and strategic legal support to its clients across India.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#contact">
                <Button variant="primary" className="w-full sm:w-auto flex items-center justify-center gap-2 group">
                Request a Consultation
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Button>
            </a>
            <a href="#about">
                <Button variant="outline" className="w-full sm:w-auto !text-white !border-white hover:!bg-white hover:!text-navy-900">
                Learn About Us
                </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;