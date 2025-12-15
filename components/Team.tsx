import React from 'react';
import { Advocate } from '../types';

const advocates: Advocate[] = [
  {
    id: 1,
    name: "XYZ",
    designation: "Senior Partner",
    experience: "25+ Years Experience",
    summary: "Expert in Corporate Law and Civil Litigation with a proven track record in high-stakes dispute resolution.",
    image: "https://images.unsplash.com/photo-1556157382-97eda2d62296?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
  },
  
];

const Team: React.FC = () => {
  return (
    <section id="team" className="py-24 bg-slate-50 border-t border-slate-200">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h2 className="text-gold-600 font-semibold tracking-widest uppercase text-sm mb-3">Our Advocates</h2>
          <h3 className="text-3xl md:text-4xl font-serif font-bold text-navy-900 mb-6">Experienced Legal Minds</h3>
          <p className="text-slate-600">
            Our team comprises dedicated professionals with diverse expertise, united by a shared commitment to legal excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {advocates.map((advocate) => (
            <div key={advocate.id} className="bg-white group hover:shadow-xl transition-shadow duration-300 border border-slate-100 overflow-hidden">
              <div className="relative h-72 overflow-hidden">
                <img 
                  src={advocate.image} 
                  alt={advocate.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 to-transparent opacity-60"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="text-gold-400 font-medium text-sm tracking-wider uppercase mb-1">{advocate.designation}</p>
                  <h4 className="text-2xl font-serif font-bold">{advocate.name}</h4>
                </div>
              </div>
              <div className="p-8">
                <p className="text-sm font-semibold text-slate-400 mb-4">{advocate.experience}</p>
                <p className="text-slate-600 leading-relaxed mb-6">{advocate.summary}</p>
                <div className="w-12 h-0.5 bg-gold-500 group-hover:w-20 transition-all duration-300"></div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-slate-500 italic text-sm">
            “Detailed team profiles will be updated soon.”
          </p>
        </div>
      </div>
    </section>
  );
};

export default Team;