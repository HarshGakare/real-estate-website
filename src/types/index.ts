export type PropertyType =
  | "House"
  | "Apartment"
  | "Villa"
  | "Condo"
  | "Townhouse"
  | "Land"
  | "Commercial";

export type PropertyStatus = "For Sale" | "For Rent" | "Sold" | "Rented";

export interface PropertyImage {
  url: string;
  publicId: string;
  isFeatured: boolean;
}

export interface PropertyLocation {
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  latitude: number;
  longitude: number;
}

export interface AgentSummary {
  _id: string;
  name: string;
  email: string;
  phone: string;
  whatsapp?: string;
  profileImage: { url: string; publicId: string };
}

export interface Agent extends AgentSummary {
  bio: string;
  socialLinks?: {
    facebook?: string;
    instagram?: string;
    linkedin?: string;
    twitter?: string;
  };
  isActive: boolean;
  propertiesCount: number;
  createdAt: string;
}

export interface Property {
  _id: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  propertyType: PropertyType;
  status: PropertyStatus;
  bedrooms: number;
  bathrooms: number;
  kitchen: number;
  area: number;
  areaUnit: "sqft" | "sqm";
  amenities: string[];
  images: PropertyImage[];
  location: PropertyLocation;
  agent: AgentSummary;
  isFeatured: boolean;
  isPublished: boolean;
  views: number;
  createdAt: string;
  updatedAt: string;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  errors?: Record<string, string[]> | null;
}

export interface PropertySearchFilters {
  keyword?: string;
  city?: string;
  propertyType?: PropertyType;
  status?: PropertyStatus;
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
  bathrooms?: number;
  kitchen?: number;
  minArea?: number;
  maxArea?: number;
  sortBy?: "newest" | "price-asc" | "price-desc";
  page?: number;
  limit?: number;
}

export interface Inquiry {
  _id: string;
  property: { _id: string; title: string; slug: string; price: number };
  agent: { _id: string; name: string; email: string };
  name: string;
  email: string;
  phone: string;
  message: string;
  status: "new" | "contacted" | "closed";
  createdAt: string;
}

export interface Lead {
  _id: string;
  property: { _id: string; title: string; slug: string; price: number };
  agent: { _id: string; name: string; email: string };
  name: string;
  email: string;
  phone: string;
  isPhoneVerified: boolean;
  source: "popup" | "manual";
  status: "new" | "contacted" | "converted" | "closed";
  createdAt: string;
}
