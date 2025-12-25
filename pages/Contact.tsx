
import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageSquare, Send } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Enquiry',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill in all required fields.");
      return;
    }
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      alert(`Thank you ${formData.name}! Your message has been sent to the UrbanNest team.`);
      setFormData({ name: '', email: '', phone: '', subject: 'General Enquiry', message: '' });
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Header */}
      <section className="bg-[#1B263B] py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-serif font-bold mb-6">Let's Connect</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Whether you're looking for your dream home or a strategic investment, we're here to guide you.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 -mt-16 pb-24">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Info Cards */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 h-full">
              <h3 className="text-2xl font-serif font-bold text-[#1B263B] mb-8">Contact Information</h3>
              
              <div className="space-y-8">
                <div className="flex items-start">
                  <div className="bg-slate-50 p-3 rounded-lg mr-4">
                    <Phone className="w-6 h-6 text-[#C5A059]" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Phone</p>
                    <p className="text-lg font-bold text-[#1B263B] hover:text-[#C5A059] cursor-pointer">+44 20 7946 0123</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-slate-50 p-3 rounded-lg mr-4">
                    <Mail className="w-6 h-6 text-[#C5A059]" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Email</p>
                    <p className="text-lg font-bold text-[#1B263B] hover:text-[#C5A059] cursor-pointer">enquiries@urbannest.co.uk</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-slate-50 p-3 rounded-lg mr-4">
                    <MapPin className="w-6 h-6 text-[#C5A059]" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Head Office</p>
                    <p className="text-lg font-bold text-[#1B263B]">45 Curzon Street, Mayfair<br />London W1J 7UZ</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-slate-50 p-3 rounded-lg mr-4">
                    <Clock className="w-6 h-6 text-[#C5A059]" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Opening Hours</p>
                    <p className="text-[#1B263B]">Mon - Fri: 09:00 - 18:00<br />Sat: 10:00 - 16:00</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-12 border-t border-slate-100 flex space-x-4">
                {['Twitter', 'LinkedIn', 'Instagram'].map(social => (
                  <button key={social} className="flex-1 bg-slate-50 py-3 rounded-lg text-sm font-bold text-[#1B263B] hover:bg-[#1B263B] hover:text-white transition-all">
                    {social}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-10 rounded-2xl shadow-xl border border-slate-100">
              <h2 className="text-3xl font-serif font-bold text-[#1B263B] mb-2">Send us a Message</h2>
              <p className="text-slate-500 mb-8">We respond to all enquiries within 24 business hours.</p>

              <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Full Name</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-[#C5A059] focus:outline-none transition-all"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Email Address</label>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-[#C5A059] focus:outline-none transition-all"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Phone (Optional)</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-[#C5A059] focus:outline-none transition-all"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Subject</label>
                  <select
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-[#C5A059] focus:outline-none appearance-none"
                    value={formData.subject}
                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                  >
                    <option>General Enquiry</option>
                    <option>Property Valuation</option>
                    <option>Viewing Request</option>
                    <option>Investment Advice</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Your Message</label>
                  <textarea
                    rows={6}
                    required
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-[#C5A059] focus:outline-none transition-all resize-none"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  ></textarea>
                </div>
                <div className="md:col-span-2">
                  <button
                    disabled={isSubmitting}
                    type="submit"
                    className="w-full bg-[#1B263B] text-white py-4 rounded-lg font-bold text-lg hover:bg-[#2C3E50] transition-all transform hover:-translate-y-1 shadow-lg flex items-center justify-center"
                  >
                    {isSubmitting ? 'Sending...' : (
                      <>
                        Send Message <Send className="ml-2 w-5 h-5" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-16 rounded-2xl overflow-hidden shadow-2xl border-4 border-white h-96 relative">
          <div className="absolute inset-0 bg-slate-200 flex items-center justify-center text-slate-400">
             {/* Map Placeholder */}
             <div className="text-center">
               <MapPin className="w-12 h-12 mx-auto mb-4" />
               <p className="text-lg font-serif font-bold text-[#1B263B]">London Mayfair Office Map</p>
               <p className="text-sm">45 Curzon Street, London W1J 7UZ</p>
               <div className="mt-4 p-4 bg-white/80 rounded-lg">
                 [ Interactive Google Map Integrated Here ]
               </div>
             </div>
          </div>
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2483.2427976267793!2d-0.14924298422999485!3d51.50873837963539!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48760529d332616b%3A0xe9f36f6d63d09a80!2sCurzon%20St%2C%20London!5e0!3m2!1sen!2suk!4v1625000000000!5m2!1sen!2suk" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={true} 
            loading="lazy"
            className="grayscale contrast-125 opacity-90"
          ></iframe>
        </div>
      </section>
    </div>
  );
};

export default Contact;
