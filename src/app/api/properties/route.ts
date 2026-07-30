import { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Property from "@/models/Property";
import Agent from "@/models/Agent";
import { createPropertySchema } from "@/lib/validations/property";
import { apiSuccess, apiError } from "@/lib/apiResponse";
import { requireAdmin } from "@/lib/requireAdmin";
import { slugify, uniqueSlug } from "@/utils/slugify";


export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const page = Math.max(1, Number(searchParams.get("page")) || 1);
    const limit = Math.min(50, Number(searchParams.get("limit")) || 12);
    const skip = (page - 1) * limit;

    const filter = { isPublished: true };

    const [properties, total] = await Promise.all([
      Property.find(filter)
        .populate("agent", "name email phone profileImage")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Property.countDocuments(filter),
    ]);

    return apiSuccess({
      properties,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("[GET /api/properties]", error);
    return apiError("Failed to fetch properties", 500);
  }
}

/**
 * POST /api/properties
 * Admin-only — creates a new listing.
 */
export async function POST(request: NextRequest) {
  const session = await requireAdmin();
  if (session instanceof NextResponse) return session;

  try {
    await connectDB();

    const body = await request.json();
    const parsed = createPropertySchema.safeParse(body);

    if (!parsed.success) {
      return apiError("Invalid input", 422, parsed.error.flatten().fieldErrors);
    }

    const data = parsed.data;

    const agentExists = await Agent.findById(data.agent);
    if (!agentExists) {
      return apiError("Selected agent does not exist", 404);
    }

    let slug = slugify(data.title);
    const existingSlug = await Property.findOne({ slug });
    if (existingSlug) {
      slug = uniqueSlug(data.title);
    }

  
    const images = data.images.some((img) => img.isFeatured)
      ? data.images
      : data.images.map((img, i) => ({ ...img, isFeatured: i === 0 }));

    const property = await Property.create({ ...data, images, slug });

    await Agent.findByIdAndUpdate(data.agent, { $inc: { propertiesCount: 1 } });

    return apiSuccess(property, "Property created successfully", 201);
  } catch (error) {
    console.error("[POST /api/properties]", error);
    return apiError("Failed to create property", 500);
  }
}
