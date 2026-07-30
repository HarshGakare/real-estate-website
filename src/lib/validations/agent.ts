import { z } from "zod";

export const socialLinksSchema = z.object({
  facebook: z.string().url().optional().or(z.literal("")),
  instagram: z.string().url().optional().or(z.literal("")),
  linkedin: z.string().url().optional().or(z.literal("")),
  twitter: z.string().url().optional().or(z.literal("")),
});

export const createAgentSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().trim().toLowerCase().email("Please provide a valid email"),
  phone: z.string().trim().min(7, "Please provide a valid phone number"),
  whatsapp: z.string().trim().optional(),
  bio: z.string().trim().min(20, "Bio must be at least 20 characters").max(1000),
  profileImage: z.object({
    url: z.string().url(),
    publicId: z.string().min(1),
  }),
  socialLinks: socialLinksSchema.optional(),
  isActive: z.boolean().default(true),
});

export const updateAgentSchema = createAgentSchema.partial();

export type CreateAgentInput = z.infer<typeof createAgentSchema>;
export type UpdateAgentInput = z.infer<typeof updateAgentSchema>;
