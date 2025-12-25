
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Shield, Globe, Award, Quote } from 'lucide-react';
import { PROPERTIES, TESTIMONIALS } from '../constants';
import PropertyCard from '../components/PropertyCard';

const Home: React.FC = () => {
  const featuredProperties = PROPERTIES.slice(0, 3);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=2000"
            alt="Luxury UK Home"
            className="w-full h-full object-cover scale-105 animate-pulse-slow"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1B263B]/90 to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white leading-tight mb-6">
              Exceptional Living in the <span className="text-[#C5A059]">Heart of Britain</span>
            </h1>
            <p className="text-xl text-slate-200 mb-10 leading-relaxed font-light">
              Experience the pinnacle of UK real estate with UrbanNest. We provide curated listings of high-end apartments, townhouses, and country villas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/properties"
                className="bg-[#C5A059] hover:bg-[#B38D4A] text-white px-8 py-4 rounded-md font-bold text-lg flex items-center justify-center transition-all transform hover:-translate-y-1 shadow-xl"
              >
                View Properties <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link
                to="/contact"
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-md font-bold text-lg flex items-center justify-center transition-all"
              >
                Book Valuation
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: 'Properties Sold', value: '1.2k+' },
            { label: 'Client Retention', value: '98%' },
            { label: 'UK Locations', value: '4 Major' },
            { label: 'Award Wins', value: '15' },
          ].map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="text-3xl font-bold text-[#1B263B] mb-1">{stat.value}</div>
              <div className="text-sm text-slate-500 uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="text-[#C5A059] font-bold uppercase tracking-[0.2em] text-xs mb-4 block">Curated Listings</span>
              <h2 className="text-4xl font-serif font-bold text-[#1B263B]">Featured Residences</h2>
            </div>
            <Link to="/properties" className="text-[#1B263B] font-bold flex items-center hover:text-[#C5A059] transition-colors group">
              Browse All Listings <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((prop) => (
              <PropertyCard key={prop.id} property={prop} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50 transform skew-x-12 translate-x-32 z-0 hidden lg:block"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-[#C5A059] font-bold uppercase tracking-[0.2em] text-xs mb-4 block">Our Commitment</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#1B263B] mb-8 leading-tight">
                Why UrbanNest UK is Your Trusted Partner
              </h2>
              
              <div className="space-y-8">
                {[
                  { icon: Shield, title: 'Unrivaled Transparency', text: 'We believe in honest valuations and crystal clear communication throughout the buying or selling journey.' },
                  { icon: Globe, title: 'Hyper-Local Expertise', text: 'Our agents live and breathe their local markets, providing deep insights you won\'t find in a brochure.' },
                  { icon: Award, title: 'Premium Service', text: 'From first viewing to keys in hand, enjoy a white-glove experience tailored to your unique requirements.' },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start">
                    <div className="bg-[#1B263B] p-3 rounded-lg mr-6">
                      <item.icon className="w-6 h-6 text-[#C5A059]" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#1B263B] mb-2">{item.title}</h3>
                      <p className="text-slate-600 leading-relaxed">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800"
                alt="Modern Office"
                className="rounded-2xl shadow-2xl relative z-10"
              />
              <div className="absolute -bottom-8 -left-8 bg-[#C5A059] p-10 rounded-2xl shadow-xl z-20 hidden md:block max-w-xs">
                <p className="text-white text-3xl font-serif font-bold mb-2">25+</p>
                <p className="text-white/80 text-sm font-medium leading-tight">Years of Combined Real Estate Excellence</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="py-24 bg-[#1B263B] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4">Prime UK Locations</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">We operate in the UK's most vibrant and dynamic housing markets.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'London', img: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&q=80&w=400', count: 42 },
              { name: 'Manchester', img: 'https://images.unsplash.com/photo-1515586838455-8f8f940d6853?auto=format&fit=crop&q=80&w=400', count: 28 },
              { name: 'Birmingham', img: 'https://images.unsplash.com/photo-1571939228382-b2f2b585ce15?auto=format&fit=crop&q=80&w=400', count: 19 },
              { name: 'Leeds', img: 'https://images.unsplash.com/photo-1618157275975-ccc126d2e1d8?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', count: 15 },
            ].map((loc, idx) => (
              <Link to="/properties" key={idx} className="group relative h-80 rounded-xl overflow-hidden shadow-lg transition-transform hover:-translate-y-2">
                <img src={loc.img} alt={loc.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1B263B] via-transparent to-transparent opacity-80"></div>
                <div className="absolute bottom-6 left-6">
                  <h3 className="text-2xl font-serif font-bold mb-1">{loc.name}</h3>
                  <p className="text-[#C5A059] text-sm font-medium">{loc.count} Properties Available</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#C5A059] font-bold uppercase tracking-[0.2em] text-xs mb-4 block">Client Stories</span>
            <h2 className="text-4xl font-serif font-bold text-[#1B263B]">Voices of Success</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-slate-50 p-10 rounded-2xl relative hover:shadow-lg transition-all">
                <Quote className="absolute top-6 right-6 w-12 h-12 text-[#C5A059]/10" />
                <p className="text-slate-600 italic mb-8 leading-relaxed">"{t.content}"</p>
                <div className="flex items-center">
                  <img src={t.avatar} alt={t.name} className="w-14 h-14 rounded-full border-2 border-[#C5A059] p-1 mr-4" />
                  <div>
                    <h4 className="font-bold text-[#1B263B]">{t.name}</h4>
                    <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
