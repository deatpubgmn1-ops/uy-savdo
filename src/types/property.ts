export type PropertyCategory =
  | 'Kvartiralar'
  | 'Hovli uylar'
  | 'Hashamatli villalar'
  | 'Tijorat binolari'
  | 'Ofislar'
  | 'Yer uchastkalari'
  | 'Yangi majmualar'
  | 'Ijara mulklari';

export type DealType = 'Sotiladi' | 'Ijaraga';

export type RenovationType =
  | 'Mualliflik dizayni'
  | 'Yevrota’mir'
  | 'Oq suvoq'
  | 'Qora suvoq'
  | 'Tayyor biznes';

export interface PropertySpec {
  label: string;
  value: string;
}

export interface PropertyAgent {
  name: string;
  role: string;
  phone: string;
  email: string;
  experienceYears: number;
}

export interface PropertyImage {
  url: string;
  caption: string;
  objectPosition: string;
}

export interface Property {
  id: string;
  title: string;
  category: PropertyCategory;
  dealType: DealType;
  priceUZS: number;
  city: string;
  district: string;
  address: string;
  lat: number;
  lng: number;
  areaSqm: number;
  landAreaSotix?: number;
  rooms: number;
  bedrooms: number;
  bathrooms: number;
  floor: number;
  totalFloors: number;
  yearBuilt: number;
  renovation: RenovationType;
  description: string;
  specifications: PropertySpec[];
  amenities: string[];
  images: PropertyImage[];
  agent: PropertyAgent;
  featured: boolean;
  verified: boolean;
  createdAt: string;
  isUserSubmitted?: boolean;
}

export interface PropertyFilters {
  query: string;
  city: string;
  district: string;
  category: PropertyCategory | 'Barchasi';
  dealType: DealType | 'Barchasi';
  minPrice: string;
  maxPrice: string;
  bedrooms: string;
  sortBy: 'newest' | 'price-asc' | 'price-desc' | 'area-desc';
}

export interface SellerInquiry {
  id: string;
  propertyId: string;
  propertyTitle: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  createdAt: string;
}
