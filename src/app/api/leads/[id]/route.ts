import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/lib/db";
import Lead from "@/models/Lead";
import { updateLeadStatusSchema } from "@/lib/validations/lead";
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
      return apiError("Invalid lead id", 400);
    }

    const body = await request.json();
    const parsed = updateLeadStatusSchema.safeParse(body);

    if (!parsed.success) {
      return apiError("Invalid input", 422, parsed.error.flatten().fieldErrors);
    }

    const updated = await Lead.findByIdAndUpdate(id, parsed.data, { new: true });
    if (!updated) {
      return apiError("Lead not found", 404);
    }

    return apiSuccess(updated, "Lead updated successfully");
  } catch (error) {
    console.error("[PATCH /api/leads/[id]]", error);
    return apiError("Failed to update lead", 500);
  }
}

export async function DELETE(request: NextRequest, { params }: RouteParams) {
  const session = await requireAdmin();
  if (session instanceof NextResponse) return session;

  try {
    await connectDB();
    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return apiError("Invalid lead id", 400);
    }

    const deleted = await Lead.findByIdAndDelete(id);
    if (!deleted) {
      return apiError("Lead not found", 404);
    }

    return apiSuccess(null, "Lead deleted successfully");
  } catch (error) {
    console.error("[DELETE /api/leads/[id]]", error);
    return apiError("Failed to delete lead", 500);
  }
}
