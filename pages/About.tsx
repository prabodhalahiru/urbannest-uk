
import React from 'react';
import { Target, Eye, Users, TrendingUp, Landmark, Award } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="relative py-24 overflow-hidden bg-[#1B263B] text-white">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <Landmark className="w-full h-full text-[#C5A059] -rotate-12 translate-x-1/4" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="text-[#C5A059] font-bold uppercase tracking-[0.3em] text-xs mb-4 block">Our Story</span>
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">Pioneering Premium Living</h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto font-light leading-relaxed">
            UrbanNest UK began with a simple mission: to redefine the property experience by combining local heritage with global luxury standards.
          </p>
        </div>
      </section>

      {/* Legacy Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1448630360428-65456885c650?q=80&w=1767&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Classic UK Architecture"
                className="rounded-2xl shadow-2xl relative z-10"
              />
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-[#C5A059]/10 rounded-full blur-3xl z-0"></div>
            </div>
            <div>
              <h2 className="text-4xl font-serif font-bold text-[#1B263B] mb-6">The UrbanNest Legacy</h2>
              <p className="text-slate-600 text-lg mb-6 leading-relaxed">
                Founded in London in 2012, UrbanNest has evolved from a boutique agency into a leading national force in premium real estate. We've weathered market shifts by maintaining a steadfast focus on one thing: exceptional client outcomes.
              </p>
              <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                Today, our team spans four major UK cities, representing some of the most prestigious postcodes in the country. We don't just sell houses; we curate the environments where life's best moments happen.
              </p>
              <div className="flex gap-8">
                <div>
                  <div className="text-3xl font-bold text-[#1B263B]">£4.2B+</div>
                  <div className="text-sm text-[#C5A059] font-bold uppercase tracking-widest">Total Sales</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-[#1B263B]">50+</div>
                  <div className="text-sm text-[#C5A059] font-bold uppercase tracking-widest">Expert Agents</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white p-12 rounded-2xl shadow-sm border border-slate-100 flex items-start space-x-8">
              <div className="bg-[#1B263B] p-4 rounded-xl shrink-0">
                <Target className="w-8 h-8 text-[#C5A059]" />
              </div>
              <div>
                <h3 className="text-3xl font-serif font-bold text-[#1B263B] mb-4">Our Mission</h3>
                <p className="text-slate-600 leading-relaxed">
                  To provide a seamless, transparent, and sophisticated real estate journey for every client, ensuring that finding the perfect home is as enjoyable as living in it.
                </p>
              </div>
            </div>
            <div className="bg-[#1B263B] p-12 rounded-2xl shadow-xl flex items-start space-x-8 text-white">
              <div className="bg-[#C5A059] p-4 rounded-xl shrink-0">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-3xl font-serif font-bold mb-4">Our Vision</h3>
                <p className="text-white/70 leading-relaxed">
                  To become the definitive symbol of UK real estate excellence, setting new benchmarks for ethical practice, technological innovation, and luxury lifestyle curation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Values */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-[#1B263B] mb-4">Our Core Values</h2>
            <p className="text-slate-500 text-lg">The principles that guide every handshake and every contract.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Users, title: 'Client Centricity', text: 'We measure our success by your satisfaction, not by our commissions.' },
              { icon: TrendingUp, title: 'Informed Innovation', text: 'Using big data and AI to find hidden value in the UK property market.' },
              { icon: Award, title: 'Unwavering Quality', text: 'If it doesn\'t meet our standard for "Premium", it doesn\'t make the list.' },
              { icon: Landmark, title: 'Heritage & Trust', text: 'Respecting the deep history of British architecture while looking forward.' },
            ].map((value, idx) => (
              <div key={idx} className="text-center group">
                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-[#1B263B] transition-all">
                  <value.icon className="w-8 h-8 text-[#C5A059]" />
                </div>
                <h4 className="text-xl font-bold text-[#1B263B] mb-3">{value.title}</h4>
                <p className="text-slate-500 leading-relaxed">{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
