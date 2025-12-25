
import React, { useState, useMemo } from 'react';
import { Search, Filter, SlidersHorizontal, ChevronDown } from 'lucide-react';
import { PROPERTIES } from '../constants';
import { UKLocation, PropertyType } from '../types';
import PropertyCard from '../components/PropertyCard';

const Properties: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState<UKLocation | 'All'>('All');
  const [typeFilter, setTypeFilter] = useState<PropertyType | 'All'>('All');
  const [priceRange, setPriceRange] = useState<number>(3000000); // Max default

  const filteredProperties = useMemo(() => {
    return PROPERTIES.filter((p) => {
      const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            p.address.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesLocation = locationFilter === 'All' || p.location === locationFilter;
      const matchesType = typeFilter === 'All' || p.type === typeFilter;
      const matchesPrice = p.price <= priceRange;

      return matchesSearch && matchesLocation && matchesType && matchesPrice;
    });
  }, [searchTerm, locationFilter, typeFilter, priceRange]);

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <div className="bg-[#1B263B] py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Luxury Portfolio</h1>
          <p className="text-slate-300 max-w-xl mx-auto">Discover our curated selection of fine UK residences.</p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="max-w-7xl mx-auto px-4 -mt-10 relative z-10">
        <div className="bg-white rounded-xl shadow-xl p-6 lg:p-8 border border-slate-100">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Search */}
            <div className="relative">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Street, area..."
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-[#C5A059] focus:outline-none transition-all"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            {/* Location */}
            <div>
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Location</label>
              <select
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-[#C5A059] focus:outline-none appearance-none cursor-pointer"
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value as any)}
              >
                <option value="All">All Regions</option>
                {Object.values(UKLocation).map((loc) => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
            </div>

            {/* Type */}
            <div>
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Property Type</label>
              <select
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-[#C5A059] focus:outline-none appearance-none cursor-pointer"
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value as any)}
              >
                <option value="All">All Types</option>
                {Object.values(PropertyType).map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            {/* Price Range */}
            <div>
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block flex justify-between">
                Max Price <span>£{(priceRange / 1000).toFixed(0)}k</span>
              </label>
              <input
                type="range"
                min="200000"
                max="3000000"
                step="50000"
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#C5A059] mt-4"
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Property Grid */}
      <div className="max-w-7xl mx-auto px-4 mt-16 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8 border-b border-slate-200 pb-4">
          <p className="text-slate-500 font-medium">
            Found <span className="text-[#1B263B] font-bold">{filteredProperties.length}</span> properties matching your criteria
          </p>
          <div className="flex items-center text-sm font-bold text-[#1B263B] uppercase tracking-widest">
            <SlidersHorizontal className="w-4 h-4 mr-2" />
            Sort: Newest First
          </div>
        </div>

        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredProperties.map((prop) => (
              <PropertyCard key={prop.id} property={prop} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-slate-100">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-8 h-8 text-slate-300" />
            </div>
            <h3 className="text-2xl font-serif font-bold text-[#1B263B] mb-2">No matching properties</h3>
            <p className="text-slate-500 mb-8">Try adjusting your filters or search terms.</p>
            <button
              onClick={() => {
                setSearchTerm('');
                setLocationFilter('All');
                setTypeFilter('All');
                setPriceRange(3000000);
              }}
              className="bg-[#C5A059] text-white px-8 py-3 rounded-md font-bold hover:bg-[#B38D4A] transition-colors"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Properties;
