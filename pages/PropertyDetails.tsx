
import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { PROPERTIES } from '../constants';
import { Bed, Bath, MapPin, CheckCircle2, ArrowLeft, Share2, Heart, Calendar, Phone, Mail } from 'lucide-react';

const PropertyDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const property = PROPERTIES.find((p) => p.id === id);
  const [activeImage, setActiveImage] = useState(property?.imageUrl);

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-serif font-bold text-[#1B263B] mb-4">Property Not Found</h2>
          <Link to="/properties" className="text-[#C5A059] font-bold flex items-center justify-center">
            <ArrowLeft className="mr-2" /> Back to Listings
          </Link>
        </div>
      </div>
    );
  }

  const allImages = [property.imageUrl, ...property.gallery];

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Navigation & Actions */}
      <div className="bg-white border-b border-slate-200 py-4 sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-between items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center text-[#1B263B] font-bold hover:text-[#C5A059] transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Search
          </button>
          <div className="flex items-center space-x-4">
            <button className="flex items-center text-slate-600 hover:text-[#1B263B] px-4 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 transition-all">
              <Share2 className="w-4 h-4 mr-2" /> Share
            </button>
            <button className="flex items-center text-slate-600 hover:text-[#1B263B] px-4 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 transition-all">
              <Heart className="w-4 h-4 mr-2" /> Save
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content (Images + Description) */}
          <div className="lg:col-span-2 space-y-10">
            {/* Gallery */}
            <div className="space-y-4">
              <div className="aspect-video w-full rounded-2xl overflow-hidden shadow-2xl relative">
                <img
                  src={activeImage}
                  alt={property.title}
                  className="w-full h-full object-cover animate-in fade-in duration-500"
                />
                <div className="absolute bottom-6 right-6 bg-[#1B263B]/80 backdrop-blur-md text-white px-4 py-2 rounded-lg text-sm font-bold">
                  View 360° Tour
                </div>
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-6 gap-4">
                {allImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(img)}
                    className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                      activeImage === img ? 'border-[#C5A059]' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`Gallery ${idx}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Header Info */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-8">
                <div>
                  <h1 className="text-4xl font-serif font-bold text-[#1B263B] mb-2">{property.title}</h1>
                  <div className="flex items-center text-slate-500 text-lg">
                    <MapPin className="w-5 h-5 mr-2 text-[#C5A059]" />
                    {property.address}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-slate-400 text-sm font-bold uppercase tracking-widest mb-1">Guide Price</div>
                  <div className="text-4xl font-bold text-[#C5A059]">£{property.price.toLocaleString()}</div>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-8 border-y border-slate-100">
                <div className="text-center md:text-left">
                  <div className="flex items-center justify-center md:justify-start text-slate-400 mb-1">
                    <Bed className="w-4 h-4 mr-2" />
                    <span className="text-xs font-bold uppercase">Bedrooms</span>
                  </div>
                  <div className="text-xl font-bold text-[#1B263B]">{property.bedrooms} Large Double</div>
                </div>
                <div className="text-center md:text-left">
                  <div className="flex items-center justify-center md:justify-start text-slate-400 mb-1">
                    <Bath className="w-4 h-4 mr-2" />
                    <span className="text-xs font-bold uppercase">Bathrooms</span>
                  </div>
                  <div className="text-xl font-bold text-[#1B263B]">{property.bathrooms} Luxury En-suite</div>
                </div>
                <div className="text-center md:text-left">
                  <div className="flex items-center justify-center md:justify-start text-slate-400 mb-1">
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    <span className="text-xs font-bold uppercase">Condition</span>
                  </div>
                  <div className="text-xl font-bold text-[#1B263B]">Turnkey</div>
                </div>
                <div className="text-center md:text-left">
                  <div className="flex items-center justify-center md:justify-start text-slate-400 mb-1">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span className="text-xs font-bold uppercase">Tenure</span>
                  </div>
                  <div className="text-xl font-bold text-[#1B263B]">Freehold</div>
                </div>
              </div>

              <div className="pt-8">
                <h3 className="text-2xl font-serif font-bold text-[#1B263B] mb-4">Property Description</h3>
                <p className="text-slate-600 leading-relaxed mb-6 text-lg">{property.description}</p>
              </div>
            </div>

            {/* Features */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
              <h3 className="text-2xl font-serif font-bold text-[#1B263B] mb-6">Premium Features</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-12">
                {property.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center py-3 border-b border-slate-50 last:border-0">
                    <CheckCircle2 className="w-5 h-5 text-[#C5A059] mr-4" />
                    <span className="text-slate-700 font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar (Enquiry Form) */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 sticky top-36">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-serif font-bold text-[#1B263B] mb-2">Interested?</h3>
                <p className="text-slate-500 text-sm">Our expert agents are ready to help you.</p>
              </div>

              <form className="space-y-4">
                <div>
                  <input
                    type="text"
                    placeholder="Full Name"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-[#C5A059] focus:outline-none transition-all"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Email Address"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-[#C5A059] focus:outline-none transition-all"
                  />
                </div>
                <div>
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-[#C5A059] focus:outline-none transition-all"
                  />
                </div>
                <div>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your requirements..."
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-[#C5A059] focus:outline-none transition-all resize-none"
                    defaultValue={`Hi, I'm interested in "${property.title}" and would like to arrange a viewing.`}
                  ></textarea>
                </div>
                <button
                  type="submit"
                  onClick={(e) => { e.preventDefault(); alert("Enquiry Sent! Our team will contact you shortly."); }}
                  className="w-full bg-[#1B263B] text-white py-4 rounded-lg font-bold text-lg hover:bg-[#2C3E50] transition-all transform hover:-translate-y-1 shadow-lg"
                >
                  Book a Viewing
                </button>
              </form>

              <div className="mt-8 pt-8 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center text-slate-600 hover:text-[#C5A059] transition-colors cursor-pointer">
                  <Phone className="w-5 h-5 mr-2" />
                  <span className="font-bold">Call Agent</span>
                </div>
                <div className="flex items-center text-slate-600 hover:text-[#C5A059] transition-colors cursor-pointer">
                  <Mail className="w-5 h-5 mr-2" />
                  <span className="font-bold">Email Agent</span>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-[#1B263B] rounded-2xl p-8 text-white">
              <h4 className="font-serif text-xl font-bold mb-6 text-[#C5A059]">Area Insight</h4>
              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-400">Nearest Station</span>
                  <span className="font-bold">0.3 miles</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-400">Local Schools</span>
                  <span className="font-bold">4 (Outstanding)</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-400">Council Tax Band</span>
                  <span className="font-bold">G</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;
