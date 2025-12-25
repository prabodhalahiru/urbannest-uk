
import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Mail, Phone, MapPin, Instagram, Facebook, Linkedin, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1B263B] text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-white flex items-center justify-center rounded-lg">
                <Home className="text-[#1B263B] w-6 h-6" />
              </div>
              <span className="text-2xl font-serif font-bold tracking-tight">
                UrbanNest<span className="text-[#C5A059]">UK</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              Curating exceptional living spaces across the United Kingdom's most prestigious locations. Expert guidance for buyers, sellers, and investors.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-[#C5A059] transition-colors"><Instagram className="w-4 h-4" /></a>
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-[#C5A059] transition-colors"><Facebook className="w-4 h-4" /></a>
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-[#C5A059] transition-colors"><Twitter className="w-4 h-4" /></a>
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-[#C5A059] transition-colors"><Linkedin className="w-4 h-4" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-serif font-bold mb-8 text-[#C5A059]">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link to="/properties" className="text-slate-400 hover:text-white transition-colors text-sm">Property Search</Link></li>
              <li><Link to="/about" className="text-slate-400 hover:text-white transition-colors text-sm">About UrbanNest</Link></li>
              <li><Link to="/contact" className="text-slate-400 hover:text-white transition-colors text-sm">Contact Agent</Link></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors text-sm">Investment Guide</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors text-sm">Selling Your Home</a></li>
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h4 className="text-lg font-serif font-bold mb-8 text-[#C5A059]">Top Locations</h4>
            <ul className="space-y-4">
              <li><Link to="/properties" className="text-slate-400 hover:text-white transition-colors text-sm">London Mayfair</Link></li>
              <li><Link to="/properties" className="text-slate-400 hover:text-white transition-colors text-sm">Manchester Ancoats</Link></li>
              <li><Link to="/properties" className="text-slate-400 hover:text-white transition-colors text-sm">Birmingham Edgbaston</Link></li>
              <li><Link to="/properties" className="text-slate-400 hover:text-white transition-colors text-sm">Leeds Roundhay</Link></li>
              <li><Link to="/properties" className="text-slate-400 hover:text-white transition-colors text-sm">Oxford Central</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-serif font-bold mb-8 text-[#C5A059]">Newsletter</h4>
            <p className="text-slate-400 text-sm mb-6">Receive curated property insights and market updates monthly.</p>
            <form className="space-y-3">
              <input
                type="email"
                placeholder="Email Address"
                className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-md text-white text-sm focus:ring-1 focus:ring-[#C5A059] focus:outline-none"
              />
              <button className="w-full bg-[#C5A059] text-white py-3 rounded-md font-bold text-sm hover:bg-[#B38D4A] transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="pt-10 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 text-xs">
            © {new Date().getFullYear()} UrbanNest UK Real Estate. All rights reserved. Developed by &nbsp; 
            <a
  href="https://www.cloudloo.com"
  target="_blank"
  rel="noopener noreferrer"
  className="hover:text-white transition-colors"
>
   cloudloo.com
</a>

          </p>
          <div className="flex space-x-8 text-xs text-slate-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
