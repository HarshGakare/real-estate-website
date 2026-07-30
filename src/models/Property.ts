import mongoose, { Schema, model, models, type Document, type Types } from "mongoose";

export type PropertyType =
  | "House"
  | "Apartment"
  | "Villa"
  | "Condo"
  | "Townhouse"
  | "Land"
  | "Commercial";

export type PropertyStatus = "For Sale" | "For Rent" | "Sold" | "Rented";

export interface IPropertyImage {
  url: string;
  publicId: string;
  isFeatured: boolean;
}

export interface IPropertyLocation {
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  latitude: number;
  longitude: number;
}

export interface IProperty extends Document {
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
  images: IPropertyImage[];
  location: IPropertyLocation;
  agent: Types.ObjectId;
  isFeatured: boolean;
  isPublished: boolean;
  views: number;
  createdAt: Date;
  updatedAt: Date;
}

const PropertySchema = new Schema<IProperty>(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: 150,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      index: true,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      maxlength: 5000,
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: 0,
    },
    propertyType: {
      type: String,
      enum: ["House", "Apartment", "Villa", "Condo", "Townhouse", "Land", "Commercial"],
      required: true,
    },
    status: {
      type: String,
      enum: ["For Sale", "For Rent", "Sold", "Rented"],
      required: true,
      default: "For Sale",
    },
    bedrooms: { type: Number, required: true, min: 0, default: 0 },
    bathrooms: { type: Number, required: true, min: 0, default: 0 },
    kitchen: { type: Number, required: true, min: 0, default: 0 },
    area: { type: Number, required: true, min: 0 },
    areaUnit: { type: String, enum: ["sqft", "sqm"], default: "sqft" },
    amenities: [{ type: String, trim: true }],
    images: [
      {
        url: { type: String, required: true },
        publicId: { type: String, required: true },
        isFeatured: { type: Boolean, default: false },
      },
    ],
    location: {
      address: { type: String, required: true },
      city: { type: String, required: true, index: true },
      state: { type: String, required: true },
      zipCode: { type: String, required: true },
      country: { type: String, required: true },
      latitude: { type: Number, required: true },
      longitude: { type: Number, required: true },
    },
    agent: {
      type: Schema.Types.ObjectId,
      ref: "Agent",
      required: [true, "Agent is required"],
    },
    isFeatured: { type: Boolean, default: false },
    isPublished: { type: Boolean, default: true },
    views: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true }
);

// Text index for keyword search across title/description/city
PropertySchema.index({
  title: "text",
  description: "text",
  "location.city": "text",
  "location.address": "text",
});

// Compound indexes to speed up common filter combinations
PropertySchema.index({ status: 1, propertyType: 1, price: 1 });
PropertySchema.index({ "location.city": 1, status: 1 });
PropertySchema.index({ createdAt: -1 });

const Property = models.Property || model<IProperty>("Property", PropertySchema);

export default Property as mongoose.Model<IProperty>;
