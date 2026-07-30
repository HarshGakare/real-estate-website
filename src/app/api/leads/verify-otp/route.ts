import { NextRequest } from "next/server";
import connectDB from "@/lib/db";
import Lead from "@/models/Lead";
import Property from "@/models/Property";
import Agent, { type IAgent } from "@/models/Agent";
import { verifyLeadOtpSchema } from "@/lib/validations/lead";
import { apiSuccess, apiError } from "@/lib/apiResponse";
import { verifyOtp } from "@/lib/otp";
import { sendEmail } from "@/lib/mailer";
import { agentLeadEmail, visitorLeadConfirmationEmail } from "@/lib/emailTemplates";


void Agent;

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const body = await request.json();
    const parsed = verifyLeadOtpSchema.safeParse(body);

    if (!parsed.success) {
      return apiError("Invalid input", 422, parsed.error.flatten().fieldErrors);
    }

    const { property: propertyId, code, ...contact } = parsed.data;

    const result = await verifyOtp(contact.phone, "lead-verification", code);

    if (!result.success) {
      const messages: Record<string, string> = {
        not_found: "No verification code found. Please request a new one.",
        expired: "This code has expired. Please request a new one.",
        invalid: "Incorrect verification code.",
        too_many_attempts: "Too many incorrect attempts. Please request a new code.",
      };
      return apiError(messages[result.reason], 401);
    }

    const property = await Property.findById(propertyId).populate<{ agent: IAgent }>("agent");
    if (!property) {
      return apiError("Property not found", 404);
    }

    const agent = property.agent;

    const lead = await Lead.create({
      property: property._id,

      agent: agent._id,
      name: contact.name,
      email: contact.email,
      phone: contact.phone,
      isPhoneVerified: true,
      source: "popup",
    });

    const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
    const propertySummary = {
      title: property.title,
      price: property.price,
      location: `${property.location.city}, ${property.location.state}`,
      url: `${appUrl}/properties/${property.slug}`,
    };

    await Promise.all([
      sendEmail({
        to: agent.email,
        subject: `New Verified Lead: ${property.title}`,
        html: agentLeadEmail(contact, propertySummary),
      }),
      sendEmail({
        to: contact.email,
        subject: "You're all set!",
        html: visitorLeadConfirmationEmail(contact, propertySummary),
      }),
    ]);

    return apiSuccess(lead, "Phone verified and lead captured successfully", 201);
  } catch (error) {
    console.error("[POST /api/leads/verify-otp]", error);
    return apiError("Failed to verify code", 500);
  }
}
