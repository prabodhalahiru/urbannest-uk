
import React from 'react';
import { Link } from 'react-router-dom';
import { Bed, Bath, MapPin, Maximize } from 'lucide-react';
import { Property } from '../types';

interface PropertyCardProps {
  property: Property;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  return (
    <div className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-slate-100 flex flex-col h-full">
      {/* Image Container */}
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={property.imageUrl}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-[#1B263B]/90 text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded shadow-lg backdrop-blur-sm">
            {property.type}
          </span>
        </div>
        <div className="absolute bottom-4 left-4">
          <span className="bg-[#C5A059] text-white text-lg font-bold px-4 py-1 rounded shadow-lg">
            £{property.price.toLocaleString()}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex-grow flex flex-col">
        <h3 className="text-xl font-serif font-bold text-[#1B263B] mb-2 group-hover:text-[#C5A059] transition-colors">
          {property.title}
        </h3>
        <div className="flex items-center text-slate-500 text-sm mb-4">
          <MapPin className="w-4 h-4 mr-1 text-[#C5A059]" />
          {property.address}
        </div>

        <div className="grid grid-cols-3 gap-4 border-t border-slate-100 pt-4 mt-auto">
          <div className="flex items-center text-slate-600">
            <Bed className="w-4 h-4 mr-2 text-[#C5A059]" />
            <span className="text-sm font-medium">{property.bedrooms} Beds</span>
          </div>
          <div className="flex items-center text-slate-600">
            <Bath className="w-4 h-4 mr-2 text-[#C5A059]" />
            <span className="text-sm font-medium">{property.bathrooms} Baths</span>
          </div>
          <div className="flex items-center justify-end">
            <Link
              to={`/property/${property.id}`}
              className="text-[#1B263B] hover:text-[#C5A059] transition-colors"
              title="View Details"
            >
              <Maximize className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
      
      <Link
        to={`/property/${property.id}`}
        className="w-full bg-slate-50 text-[#1B263B] py-3 text-center font-semibold text-sm group-hover:bg-[#1B263B] group-hover:text-white transition-all border-t border-slate-100"
      >
        View Details
      </Link>
    </div>
  );
};

export default PropertyCard;
