import mongoose, { Schema, model, models, type Document } from "mongoose";

export type OtpPurpose = "admin-login" | "lead-verification";

export interface IOtp extends Document {
  identifier: string; // email for admin-login, phone for lead-verification
  code: string;
  purpose: OtpPurpose;
  isUsed: boolean;
  attempts: number;
  expiresAt: Date;
  createdAt: Date;
}

const OtpSchema = new Schema<IOtp>(
  {
    identifier: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      index: true,
    },
    code: {
      type: String,
      required: true,
    },
    purpose: {
      type: String,
      enum: ["admin-login", "lead-verification"],
      required: true,
    },
    isUsed: {
      type: Boolean,
      default: false,
    },
    attempts: {
      type: Number,
      default: 0,
      max: 5,
    },
    expiresAt: {
      type: Date,
      required: true,
    },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

// TTL index — MongoDB automatically deletes the document once expiresAt passes.
// This keeps the OTP collection self-cleaning with no cron job needed.
OtpSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });
OtpSchema.index({ identifier: 1, purpose: 1 });

const Otp = models.Otp || model<IOtp>("Otp", OtpSchema);

export default Otp as mongoose.Model<IOtp>;
