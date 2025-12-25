
export enum PropertyType {
  Apartment = 'Apartment',
  House = 'House',
  Villa = 'Villa'
}

export enum UKLocation {
  London = 'London',
  Manchester = 'Manchester',
  Birmingham = 'Birmingham',
  Leeds = 'Leeds'
}

export interface Property {
  id: string;
  title: string;
  price: number;
  location: UKLocation;
  type: PropertyType;
  bedrooms: number;
  bathrooms: number;
  address: string;
  description: string;
  features: string[];
  imageUrl: string;
  gallery: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
}
