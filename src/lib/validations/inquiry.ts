import { z } from "zod";

export const createInquirySchema = z.object({
  property: z.string().min(1, "Property is required"),
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().trim().toLowerCase().email("Please provide a valid email"),
  phone: z.string().trim().min(7, "Please provide a valid phone number"),
  message: z.string().trim().min(5, "Message must be at least 5 characters").max(2000),
});

export const updateInquiryStatusSchema = z.object({
  status: z.enum(["new", "contacted", "closed"]),
});

export type CreateInquiryInput = z.infer<typeof createInquirySchema>;
