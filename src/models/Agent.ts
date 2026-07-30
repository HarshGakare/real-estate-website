import mongoose, { Schema, model, models, type Document } from "mongoose";

export interface ISocialLinks {
  facebook?: string;
  instagram?: string;
  linkedin?: string;
  twitter?: string;
}

export interface IAgent extends Document {
  name: string;
  email: string;
  phone: string;
  whatsapp?: string;
  bio: string;
  profileImage: {
    url: string;
    publicId: string;
  };
  socialLinks?: ISocialLinks;
  isActive: boolean;
  propertiesCount: number;
  createdAt: Date;
  updatedAt: Date;
}

const AgentSchema = new Schema<IAgent>(
  {
    name: {
      type: String,
      required: [true, "Agent name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Agent email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Please provide a valid email"],
    },
    phone: {
      type: String,
      required: [true, "Agent phone number is required"],
      trim: true,
    },
    whatsapp: {
      type: String,
      trim: true,
    },
    bio: {
      type: String,
      required: [true, "Bio is required"],
      maxlength: 1000,
    },
    profileImage: {
      url: { type: String, required: true },
      publicId: { type: String, required: true },
    },
    socialLinks: {
      facebook: { type: String, trim: true },
      instagram: { type: String, trim: true },
      linkedin: { type: String, trim: true },
      twitter: { type: String, trim: true },
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    propertiesCount: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  { timestamps: true }
);

AgentSchema.index({ name: "text", email: "text" });

const Agent = models.Agent || model<IAgent>("Agent", AgentSchema);

export default Agent as mongoose.Model<IAgent>;
