import React from 'react';
import { Shield, BookOpen, Users, Award } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Content Column */}
          <div className="lg:w-1/2">
            <h2 className="text-gold-600 font-semibold tracking-widest uppercase text-sm mb-3">Who We Are</h2>
            <h3 className="text-3xl md:text-4xl font-serif font-bold text-navy-900 mb-6">
              Unwavering Commitment to <span className="italic text-slate-600">Justice & Integrity</span>
            </h3>
            
            <div className="space-y-6 text-slate-600 leading-relaxed text-lg">
              <p>
                Founded on the principles of excellence and ethical practice, Mambia Alliances has established itself as a cornerstone of reliable legal counsel. We understand that legal challenges can be complex and daunting; our mission is to provide clarity and decisive action.
              </p>
              <p>
                Our firm prides itself on a client-focused approach, ensuring that every strategy is tailored to the unique needs of those we represent. Whether navigating corporate intricacies or personal legal matters, we emphasize integrity, confidentiality, and sound legal strategy above all else.
              </p>
              <p>
                We are committed to delivering practical, results-oriented solutions. Our team brings a wealth of knowledge and a disciplined work ethic to every case, striving not just for favorable outcomes, but for enduring trust.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 mt-10">
              <div className="flex items-start gap-4">
                <div className="bg-navy-50 p-3 rounded-lg text-navy-900">
                  <Shield size={24} />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-navy-900">Ethical Practice</h4>
                  <p className="text-sm text-slate-600 mt-1">Uncompromising integrity in every case.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-navy-50 p-3 rounded-lg text-navy-900">
                  <Users size={24} />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-navy-900">Client Focused</h4>
                  <p className="text-sm text-slate-600 mt-1">Your interests are our top priority.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Image Column */}
          <div className="lg:w-1/2 relative">
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-gold-500 hidden md:block"></div>
            <div className="relative overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1555374018-13a8994ab246?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                alt="Lawyers discussing strategy" 
                className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-0 right-0 bg-gold-600 text-white p-8 max-w-xs hidden md:block">
                <p className="font-serif text-2xl font-bold italic">"Justice consists not in being neutral between right and wrong, but in finding out the right and upholding it."</p>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-4 border-r-4 border-gold-500 hidden md:block"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;