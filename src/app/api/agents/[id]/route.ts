import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/lib/db";
import Agent from "@/models/Agent";
import Property from "@/models/Property";
import { updateAgentSchema } from "@/lib/validations/agent";
import { apiSuccess, apiError } from "@/lib/apiResponse";
import { requireAdmin } from "@/lib/requireAdmin";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    await connectDB();
    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return apiError("Invalid agent id", 400);
    }

    const agent = await Agent.findById(id).lean();
    if (!agent) {
      return apiError("Agent not found", 404);
    }

    const properties = await Property.find({ agent: id, isPublished: true })
      .sort({ createdAt: -1 })
      .lean();

    return apiSuccess({ agent, properties });
  } catch (error) {
    console.error("[GET /api/agents/[id]]", error);
    return apiError("Failed to fetch agent", 500);
  }
}

/** PUT /api/agents/[id] — admin-only. */
export async function PUT(request: NextRequest, { params }: RouteParams) {
  const session = await requireAdmin();
  if (session instanceof NextResponse) return session;

  try {
    await connectDB();
    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return apiError("Invalid agent id", 400);
    }

    const body = await request.json();
    const parsed = updateAgentSchema.safeParse(body);

    if (!parsed.success) {
      return apiError("Invalid input", 422, parsed.error.flatten().fieldErrors);
    }

    if (parsed.data.email) {
      const emailTaken = await Agent.findOne({
        email: parsed.data.email,
        _id: { $ne: id },
      });
      if (emailTaken) {
        return apiError("An agent with this email already exists", 409);
      }
    }

    const updated = await Agent.findByIdAndUpdate(id, parsed.data, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      return apiError("Agent not found", 404);
    }

    return apiSuccess(updated, "Agent updated successfully");
  } catch (error) {
    console.error("[PUT /api/agents/[id]]", error);
    return apiError("Failed to update agent", 500);
  }
}

/** DELETE /api/agents/[id] — admin-only. Blocked if the agent has active listings. */
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  const session = await requireAdmin();
  if (session instanceof NextResponse) return session;

  try {
    await connectDB();
    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return apiError("Invalid agent id", 400);
    }

    const propertyCount = await Property.countDocuments({ agent: id });
    if (propertyCount > 0) {
      return apiError(
        `Cannot delete this agent — they have ${propertyCount} listed propert${propertyCount === 1 ? "y" : "ies"}. Reassign or delete those first.`,
        409
      );
    }

    const deleted = await Agent.findByIdAndDelete(id);
    if (!deleted) {
      return apiError("Agent not found", 404);
    }

    return apiSuccess(null, "Agent deleted successfully");
  } catch (error) {
    console.error("[DELETE /api/agents/[id]]", error);
    return apiError("Failed to delete agent", 500);
  }
}
