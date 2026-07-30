import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Inquiry from "@/models/Inquiry";
import Property from "@/models/Property";
import Agent, { type IAgent } from "@/models/Agent";
import { createInquirySchema } from "@/lib/validations/inquiry";
import { apiSuccess, apiError } from "@/lib/apiResponse";
import { requireAdmin } from "@/lib/requireAdmin";
import { sendEmail } from "@/lib/mailer";
import { agentInquiryEmail, visitorInquiryConfirmationEmail } from "@/lib/emailTemplates";


void Agent;


export async function GET(request: NextRequest) {
  const session = await requireAdmin();
  if (session instanceof NextResponse) return session;

  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const page = Math.max(1, Number(searchParams.get("page")) || 1);
    const limit = Math.min(50, Number(searchParams.get("limit")) || 20);
    const status = searchParams.get("status");
    const skip = (page - 1) * limit;

    const filter = status ? { status } : {};

    const [inquiries, total] = await Promise.all([
      Inquiry.find(filter)
        .populate("property", "title slug price")
        .populate("agent", "name email")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Inquiry.countDocuments(filter),
    ]);

    return apiSuccess({
      inquiries,
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
    });
  } catch (error) {
    console.error("[GET /api/inquiries]", error);
    return apiError("Failed to fetch inquiries", 500);
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const body = await request.json();
    const parsed = createInquirySchema.safeParse(body);

    if (!parsed.success) {
      return apiError("Invalid input", 422, parsed.error.flatten().fieldErrors);
    }

    const { property: propertyId, ...contact } = parsed.data;

    const property = await Property.findById(propertyId).populate<{ agent: IAgent }>("agent");
    if (!property) {
      return apiError("Property not found", 404);
    }

    const agent = property.agent;

    const inquiry = await Inquiry.create({
      property: property._id,
      agent: agent._id,
      ...contact,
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
        subject: `New Inquiry: ${property.title}`,
        html: agentInquiryEmail(contact, propertySummary),
      }),
      sendEmail({
        to: contact.email,
        subject: "We received your inquiry",
        html: visitorInquiryConfirmationEmail(contact, propertySummary),
      }),
    ]);

    return apiSuccess(inquiry, "Inquiry submitted successfully", 201);
  } catch (error) {
    console.error("[POST /api/inquiries]", error);
    return apiError("Failed to submit inquiry", 500);
  }
}
