import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Lead from "@/models/Lead";
import Property from "@/models/Property";
import { requestLeadOtpSchema } from "@/lib/validations/lead";
import { apiSuccess, apiError } from "@/lib/apiResponse";
import { requireAdmin } from "@/lib/requireAdmin";
import { createOtp } from "@/lib/otp";
import { sendSms, otpSmsBody } from "@/lib/sms";

const OTP_EXPIRY_MINUTES = Number(process.env.OTP_EXPIRY_MINUTES) || 5;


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

    const [leads, total] = await Promise.all([
      Lead.find(filter)
        .populate("property", "title slug price")
        .populate("agent", "name email")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Lead.countDocuments(filter),
    ]);

    return apiSuccess({
      leads,
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
    });
  } catch (error) {
    console.error("[GET /api/leads]", error);
    return apiError("Failed to fetch leads", 500);
  }
}


export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const body = await request.json();
    const parsed = requestLeadOtpSchema.safeParse(body);

    if (!parsed.success) {
      return apiError("Invalid input", 422, parsed.error.flatten().fieldErrors);
    }

    const { property: propertyId, phone } = parsed.data;

    const property = await Property.findById(propertyId);
    if (!property) {
      return apiError("Property not found", 404);
    }

    const code = await createOtp(phone, "lead-verification");

    const smsResult = await sendSms(phone, otpSmsBody(code, OTP_EXPIRY_MINUTES));

    if (!smsResult.success) {
      return apiError("Failed to send verification code. Please try again.", 500);
    }

    return apiSuccess(null, "Verification code sent to your phone.");
  } catch (error) {
    console.error("[POST /api/leads]", error);
    return apiError("Failed to send verification code", 500);
  }
}
