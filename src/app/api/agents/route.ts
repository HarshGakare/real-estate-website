import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Agent from "@/models/Agent";
import { createAgentSchema } from "@/lib/validations/agent";
import { apiSuccess, apiError } from "@/lib/apiResponse";
import { requireAdmin } from "@/lib/requireAdmin";

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const activeOnly = searchParams.get("activeOnly") !== "false";

    const filter = activeOnly ? { isActive: true } : {};

    const agents = await Agent.find(filter).sort({ name: 1 }).lean();

    return apiSuccess(agents);
  } catch (error) {
    console.error("[GET /api/agents]", error);
    return apiError("Failed to fetch agents", 500);
  }
}


export async function POST(request: NextRequest) {
  const session = await requireAdmin();
  if (session instanceof NextResponse) return session;

  try {
    await connectDB();

    const body = await request.json();
    const parsed = createAgentSchema.safeParse(body);

    if (!parsed.success) {
      return apiError("Invalid input", 422, parsed.error.flatten().fieldErrors);
    }

    const existing = await Agent.findOne({ email: parsed.data.email });
    if (existing) {
      return apiError("An agent with this email already exists", 409);
    }

    const agent = await Agent.create(parsed.data);

    return apiSuccess(agent, "Agent created successfully", 201);
  } catch (error) {
    console.error("[POST /api/agents]", error);
    return apiError("Failed to create agent", 500);
  }
}
