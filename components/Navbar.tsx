
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Home as HomeIcon } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Properties', path: '/properties' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="w-10 h-10 bg-[#1B263B] flex items-center justify-center rounded-lg transition-transform group-hover:scale-110">
                <HomeIcon className="text-[#C5A059] w-6 h-6" />
              </div>
              <span className="text-2xl font-serif font-bold tracking-tight text-[#1B263B]">
                UrbanNest<span className="text-[#C5A059]">UK</span>
              </span>
            </Link>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-[#C5A059] ${
                  isActive(link.path) ? 'text-[#C5A059]' : 'text-slate-600'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/properties"
              className="bg-[#1B263B] text-white px-6 py-2 rounded font-medium text-sm hover:bg-[#2C3E50] transition-all"
            >
              Listings
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-[#1B263B]"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Links */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 shadow-xl py-4 animate-in slide-in-from-top duration-300">
          <div className="px-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 text-base font-medium rounded-md ${
                  isActive(link.path)
                    ? 'bg-slate-50 text-[#C5A059]'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/properties"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center bg-[#1B263B] text-white px-3 py-3 rounded-md font-medium mt-4"
            >
              View Listings
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
