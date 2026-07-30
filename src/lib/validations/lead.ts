import { z } from "zod";

export const requestLeadOtpSchema = z.object({
  property: z.string().min(1, "Property is required"),
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().trim().toLowerCase().email("Please provide a valid email"),
  phone: z
    .string()
    .trim()
    .min(10, "Please provide a valid phone number including country code")
    .regex(/^\+?[1-9]\d{7,14}$/, "Phone must be in E.164 format, e.g. +14155552671"),
});

export const verifyLeadOtpSchema = requestLeadOtpSchema.extend({
  code: z
    .string()
    .trim()
    .length(6, "OTP must be 6 digits")
    .regex(/^\d+$/, "OTP must contain only digits"),
});

export const updateLeadStatusSchema = z.object({
  status: z.enum(["new", "contacted", "converted", "closed"]),
});

export type RequestLeadOtpInput = z.infer<typeof requestLeadOtpSchema>;
export type VerifyLeadOtpInput = z.infer<typeof verifyLeadOtpSchema>;
