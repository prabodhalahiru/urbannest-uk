
import { Property, UKLocation, PropertyType, Testimonial } from './types';

export const PROPERTIES: Property[] = [
  {
    id: '1',
    title: 'The Kensington Penthouse',
    price: 1850000,
    location: UKLocation.London,
    type: PropertyType.Apartment,
    bedrooms: 3,
    bathrooms: 3,
    address: 'High Street Kensington, London W8',
    description: 'An exquisite luxury penthouse offering panoramic views of the city skyline. Features floor-to-ceiling windows, a private terrace, and bespoke interior design.',
    features: ['24-hour concierge', 'Private Lift Access', 'Climate Control', 'Home Cinema'],
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800',
    gallery: [
      'https://images.unsplash.com/photo-1600607687940-c52af096999a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1600566753190-17f0bb2a6c3e?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: '2',
    title: 'Contemporary Manchester Townhouse',
    price: 425000,
    location: UKLocation.Manchester,
    type: PropertyType.House,
    bedrooms: 4,
    bathrooms: 2,
    address: 'Ancoats Square, Manchester M4',
    description: 'Modern urban living at its finest. This newly renovated townhouse in the heart of Ancoats combines industrial heritage with contemporary luxury.',
    features: ['Roof Garden', 'Underfloor Heating', 'Smart Home Integration', 'Integrated Appliances'],
    imageUrl: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=800',
    gallery: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: '3',
    title: 'Georgian Country Villa',
    price: 1250000,
    location: UKLocation.Birmingham,
    type: PropertyType.Villa,
    bedrooms: 6,
    bathrooms: 4,
    address: 'Edgbaston Park, Birmingham B15',
    description: 'A stunning Grade II listed Georgian villa set within half an acre of landscaped gardens. Perfectly preserved original features with high-end modern updates.',
    features: ['Original Fireplaces', 'Wine Cellar', 'Coach House', 'Landscaped Gardens'],
    imageUrl: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=800',
    gallery: []
  },
  {
    id: '4',
    title: 'Leeds Waterside Apartment',
    price: 315000,
    location: UKLocation.Leeds,
    type: PropertyType.Apartment,
    bedrooms: 2,
    bathrooms: 2,
    address: 'Dock Street, Leeds LS10',
    description: 'Sophisticated waterfront living in Leeds. This apartment features south-facing balconies overlooking the River Aire.',
    features: ['River Views', 'Underground Parking', 'Open Plan Living', 'Near Train Station'],
    imageUrl: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&q=80&w=800',
    gallery: []
  },
  {
    id: '5',
    title: 'Mayfair Executive Suite',
    price: 2450000,
    location: UKLocation.London,
    type: PropertyType.Apartment,
    bedrooms: 2,
    bathrooms: 2,
    address: 'Park Lane, London W1',
    description: 'An ultra-exclusive apartment in the heart of Mayfair. Designed for the discerning executive, offering unmatched prestige and security.',
    features: ['Valet Parking', 'Membership to Local Club', 'Marble Bathrooms', 'Chef\'s Kitchen'],
    imageUrl: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=800',
    gallery: []
  },
  {
    id: '6',
    title: 'Victorian Family Home',
    price: 550000,
    location: UKLocation.Leeds,
    type: PropertyType.House,
    bedrooms: 5,
    bathrooms: 3,
    address: 'Roundhay Road, Leeds LS8',
    description: 'A spacious Victorian semi-detached home located moments from Roundhay Park. Excellent schools and local amenities nearby.',
    features: ['Period Features', 'Large Garden', 'Basement Conversion', 'Family Kitchen'],
    imageUrl: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&q=80&w=800',
    gallery: []
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'James Harrison',
    role: 'Home Buyer',
    content: "UrbanNest made my first home purchase in London seamless. Their expertise in the local market is unparalleled.",
    avatar: 'https://i.pravatar.cc/150?u=james'
  },
  {
    id: '2',
    name: 'Sarah Jenkins',
    role: 'Property Investor',
    content: "The transparency and data-driven insights provided by UrbanNest helped me secure high-yield properties in Manchester.",
    avatar: 'https://i.pravatar.cc/150?u=sarah'
  },
  {
    id: '3',
    name: 'Michael Thompson',
    role: 'Seller',
    content: "They sold my villa within two weeks for above the asking price. Professionalism at its best.",
    avatar: 'https://i.pravatar.cc/150?u=michael'
  }
];
