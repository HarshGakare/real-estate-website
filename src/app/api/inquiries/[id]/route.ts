import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/lib/db";
import Inquiry from "@/models/Inquiry";
import { updateInquiryStatusSchema } from "@/lib/validations/inquiry";
import { apiSuccess, apiError } from "@/lib/apiResponse";
import { requireAdmin } from "@/lib/requireAdmin";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: NextRequest, { params }: RouteParams) {
  const session = await requireAdmin();
  if (session instanceof NextResponse) return session;

  try {
    await connectDB();
    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return apiError("Invalid inquiry id", 400);
    }

    const body = await request.json();
    const parsed = updateInquiryStatusSchema.safeParse(body);

    if (!parsed.success) {
      return apiError("Invalid input", 422, parsed.error.flatten().fieldErrors);
    }

    const updated = await Inquiry.findByIdAndUpdate(id, parsed.data, { new: true });
    if (!updated) {
      return apiError("Inquiry not found", 404);
    }

    return apiSuccess(updated, "Inquiry updated successfully");
  } catch (error) {
    console.error("[PATCH /api/inquiries/[id]]", error);
    return apiError("Failed to update inquiry", 500);
  }
}

export async function DELETE(request: NextRequest, { params }: RouteParams) {
  const session = await requireAdmin();
  if (session instanceof NextResponse) return session;

  try {
    await connectDB();
    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return apiError("Invalid inquiry id", 400);
    }

    const deleted = await Inquiry.findByIdAndDelete(id);
    if (!deleted) {
      return apiError("Inquiry not found", 404);
    }

    return apiSuccess(null, "Inquiry deleted successfully");
  } catch (error) {
    console.error("[DELETE /api/inquiries/[id]]", error);
    return apiError("Failed to delete inquiry", 500);
  }
}
