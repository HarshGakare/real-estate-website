import { z } from "zod";

export const propertyTypeEnum = z.enum([
  "House",
  "Apartment",
  "Villa",
  "Condo",
  "Townhouse",
  "Land",
  "Commercial",
]);

export const propertyStatusEnum = z.enum(["For Sale", "For Rent", "Sold", "Rented"]);

export const propertyImageSchema = z.object({
  url: z.string().url(),
  publicId: z.string().min(1),
  isFeatured: z.boolean().default(false),
});

export const propertyLocationSchema = z.object({
  address: z.string().min(1, "Address is required"),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State is required"),
  zipCode: z.string().min(1, "Zip code is required"),
  country: z.string().min(1, "Country is required"),
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
});

export const createPropertySchema = z.object({
  title: z.string().trim().min(3, "Title must be at least 3 characters").max(150),
  description: z.string().trim().min(20, "Description must be at least 20 characters").max(5000),
  price: z.number().positive("Price must be greater than 0"),
  propertyType: propertyTypeEnum,
  status: propertyStatusEnum.default("For Sale"),
  bedrooms: z.number().int().min(0),
  bathrooms: z.number().int().min(0),
  kitchen: z.number().int().min(0),
  area: z.number().positive("Area must be greater than 0"),
  areaUnit: z.enum(["sqft", "sqm"]).default("sqft"),
  amenities: z.array(z.string().trim()).default([]),
  images: z.array(propertyImageSchema).min(1, "At least one image is required"),
  location: propertyLocationSchema,
  agent: z.string().min(1, "Agent is required"),
  isFeatured: z.boolean().default(false),
  isPublished: z.boolean().default(true),
});

export const updatePropertySchema = createPropertySchema.partial();

export const propertySearchSchema = z.object({
  keyword: z.string().trim().optional(),
  city: z.string().trim().optional(),
  propertyType: propertyTypeEnum.optional(),
  status: propertyStatusEnum.optional(),
  minPrice: z.coerce.number().min(0).optional(),
  maxPrice: z.coerce.number().min(0).optional(),
  bedrooms: z.coerce.number().int().min(0).optional(),
  bathrooms: z.coerce.number().int().min(0).optional(),
  kitchen: z.coerce.number().int().min(0).optional(),
  minArea: z.coerce.number().min(0).optional(),
  maxArea: z.coerce.number().min(0).optional(),
  sortBy: z.enum(["newest", "price-asc", "price-desc"]).default("newest"),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(12),
});

export type CreatePropertyInput = z.infer<typeof createPropertySchema>;
export type UpdatePropertyInput = z.infer<typeof updatePropertySchema>;
export type PropertySearchInput = z.infer<typeof propertySearchSchema>;
