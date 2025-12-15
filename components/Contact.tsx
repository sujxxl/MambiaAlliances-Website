import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import Button from './ui/Button';
import { ContactFormData } from '../types';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // WhatsApp Integration
    const destinationPhone = "1111111111";
    const { name, phone: phoneNumber, email, message: query } = formData;

    const message = `CONSULTATION QUERY:
Name: ${name}
Ph no: ${phoneNumber}
Email: ${email}
Query: ${query}`;

    const whatsappURL = `https://wa.me/${destinationPhone}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");

    // UI Feedback
    setSubmitted(true);
    // Reset after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 3000);
  };

  return (
    <section id="contact" className="py-24 bg-navy-900 text-white relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-navy-800/30 transform skew-x-12 z-0"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-gold-500 font-semibold tracking-widest uppercase text-sm mb-3">Get In Touch</h2>
          <h3 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">Contact Us</h3>
          <p className="text-gray-400 max-w-xl mx-auto">
            Ready to discuss your legal needs? Reach out to us for a confidential consultation.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 max-w-6xl mx-auto">
          
          {/* Contact Info */}
          <div className="lg:w-1/3 space-y-8">
            <div className="bg-navy-800/50 p-8 border border-navy-700 backdrop-blur-sm">
              <h4 className="font-serif text-xl font-bold text-white mb-6">Firm Office</h4>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="text-gold-500 mt-1"><MapPin size={20} /></div>
                  <div>
                    <p className="text-gray-300">123 Legal Enclave, High Court Road</p>
                    <p className="text-gray-300">Mumbai, Maharashtra 400001</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="text-gold-500 mt-1"><Phone size={20} /></div>
                  <div>
                    <p className="text-gray-300">+91 22 1234 5678</p>
                    <p className="text-gray-400 text-sm">Mon-Fri, 9am - 6pm</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="text-gold-500 mt-1"><Mail size={20} /></div>
                  <div>
                    <p className="text-gray-300">contact@mambiaalliances.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-navy-800/50 p-8 border border-navy-700 backdrop-blur-sm">
               <h4 className="font-serif text-lg font-bold text-white mb-4 flex items-center gap-2">
                 <Clock size={18} className="text-gold-500" /> Office Hours
               </h4>
               <ul className="space-y-2 text-gray-300 text-sm">
                 <li className="flex justify-between"><span>Monday - Friday</span> <span>9:30 AM - 6:30 PM</span></li>
                 <li className="flex justify-between"><span>Saturday</span> <span>10:00 AM - 2:00 PM</span></li>
                 <li className="flex justify-between text-gray-500"><span>Sunday</span> <span>Closed</span></li>
               </ul>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:w-2/3">
            <form onSubmit={handleSubmit} className="bg-white p-8 md:p-10 shadow-2xl">
              <h4 className="font-serif text-2xl font-bold text-navy-900 mb-6">Request a Consultation</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 text-gray-900 focus:ring-1 focus:ring-gold-500 focus:border-gold-500 outline-none transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 text-gray-900 focus:ring-1 focus:ring-gold-500 focus:border-gold-500 outline-none transition-all"
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 text-gray-900 focus:ring-1 focus:ring-gold-500 focus:border-gold-500 outline-none transition-all"
                  placeholder="john@example.com"
                />
              </div>

              <div className="mb-8">
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">How can we help?</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 text-gray-900 focus:ring-1 focus:ring-gold-500 focus:border-gold-500 outline-none transition-all resize-none"
                  placeholder="Briefly describe your legal matter..."
                ></textarea>
              </div>

              <Button 
                type="submit" 
                disabled={submitted}
                className="w-full py-4 text-center"
              >
                {submitted ? 'Opening WhatsApp...' : 'Send Message'}
              </Button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;