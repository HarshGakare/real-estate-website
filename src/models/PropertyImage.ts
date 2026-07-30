import mongoose, { Schema, model, models, type Document, type Types } from "mongoose";


export interface IPropertyImage extends Document {
  property?: Types.ObjectId;
  url: string;
  publicId: string;
  width?: number;
  height?: number;
  format?: string;
  bytes?: number;
  uploadedBy: Types.ObjectId; // admin User who uploaded it
  createdAt: Date;
}

const PropertyImageSchema = new Schema<IPropertyImage>(
  {
    property: {
      type: Schema.Types.ObjectId,
      ref: "Property",
      index: true,
    },
    url: {
      type: String,
      required: true,
    },
    publicId: {
      type: String,
      required: true,
      unique: true,
    },
    width: Number,
    height: Number,
    format: String,
    bytes: Number,
    uploadedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

const PropertyImage =
  models.PropertyImage || model<IPropertyImage>("PropertyImage", PropertyImageSchema);

export default PropertyImage as mongoose.Model<IPropertyImage>;
