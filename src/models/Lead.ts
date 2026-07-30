import mongoose, { Schema, model, models, type Document, type Types } from "mongoose";

export interface ILead extends Document {
  property: Types.ObjectId;
  agent: Types.ObjectId;
  name: string;
  email: string;
  phone: string;
  isPhoneVerified: boolean;
  source: "popup" | "manual";
  status: "new" | "contacted" | "converted" | "closed";
  createdAt: Date;
  updatedAt: Date;
}

const LeadSchema = new Schema<ILead>(
  {
    property: {
      type: Schema.Types.ObjectId,
      ref: "Property",
      required: true,
      index: true,
    },
    agent: {
      type: Schema.Types.ObjectId,
      ref: "Agent",
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Please provide a valid email"],
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
    },
    isPhoneVerified: {
      type: Boolean,
      default: false,
    },
    source: {
      type: String,
      enum: ["popup", "manual"],
      default: "popup",
    },
    status: {
      type: String,
      enum: ["new", "contacted", "converted", "closed"],
      default: "new",
    },
  },
  { timestamps: true }
);

LeadSchema.index({ createdAt: -1 });
// Prevent duplicate unverified leads for the same phone+property pair
LeadSchema.index({ phone: 1, property: 1 });

const Lead = models.Lead || model<ILead>("Lead", LeadSchema);

export default Lead as mongoose.Model<ILead>;
