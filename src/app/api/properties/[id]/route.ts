import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Property from "@/models/Property";
import Agent from "@/models/Agent";
import { updatePropertySchema } from "@/lib/validations/property";
import { apiSuccess, apiError } from "@/lib/apiResponse";
import { requireAdmin } from "@/lib/requireAdmin";
import { slugify, uniqueSlug } from "@/utils/slugify";
import mongoose from "mongoose";

interface RouteParams {
  params: Promise<{ id: string }>;
}

function isValidObjectId(id: string) {
  return mongoose.Types.ObjectId.isValid(id);
}


export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    await connectDB();
    const { id } = await params;

    const query = isValidObjectId(id) ? { _id: id } : { slug: id };

    const property = await Property.findOne(query)
      .populate("agent", "name email phone whatsapp bio profileImage socialLinks")
      .lean();

    if (!property) {
      return apiError("Property not found", 404);
    }

    await Property.updateOne(query, { $inc: { views: 1 } });

    return apiSuccess(property);
  } catch (error) {
    console.error("[GET /api/properties/[id]]", error);
    return apiError("Failed to fetch property", 500);
  }
}


export async function PUT(request: NextRequest, { params }: RouteParams) {
  const session = await requireAdmin();
  if (session instanceof NextResponse) return session;

  try {
    await connectDB();
    const { id } = await params;

    if (!isValidObjectId(id)) {
      return apiError("Invalid property id", 400);
    }

    const body = await request.json();
    const parsed = updatePropertySchema.safeParse(body);

    if (!parsed.success) {
      return apiError("Invalid input", 422, parsed.error.flatten().fieldErrors);
    }

    const data = parsed.data;
    const existing = await Property.findById(id);

    if (!existing) {
      return apiError("Property not found", 404);
    }

    if (data.agent && data.agent !== existing.agent.toString()) {
      const newAgentExists = await Agent.findById(data.agent);
      if (!newAgentExists) {
        return apiError("Selected agent does not exist", 404);
      }
      await Agent.findByIdAndUpdate(existing.agent, { $inc: { propertiesCount: -1 } });
      await Agent.findByIdAndUpdate(data.agent, { $inc: { propertiesCount: 1 } });
    }

    // Re-slugify only if the title changed, keep the old slug otherwise.
    let slug = existing.slug;
    if (data.title && data.title !== existing.title) {
      slug = slugify(data.title);
      const collision = await Property.findOne({ slug, _id: { $ne: id } });
      if (collision) {
        slug = uniqueSlug(data.title);
      }
    }

    const updated = await Property.findByIdAndUpdate(
      id,
      { ...data, slug },
      { new: true, runValidators: true }
    ).populate("agent", "name email phone profileImage");

    return apiSuccess(updated, "Property updated successfully");
  } catch (error) {
    console.error("[PUT /api/properties/[id]]", error);
    return apiError("Failed to update property", 500);
  }
}


export async function DELETE(request: NextRequest, { params }: RouteParams) {
  const session = await requireAdmin();
  if (session instanceof NextResponse) return session;

  try {
    await connectDB();
    const { id } = await params;

    if (!isValidObjectId(id)) {
      return apiError("Invalid property id", 400);
    }

    const property = await Property.findByIdAndDelete(id);

    if (!property) {
      return apiError("Property not found", 404);
    }

    await Agent.findByIdAndUpdate(property.agent, { $inc: { propertiesCount: -1 } });


    return apiSuccess(null, "Property deleted successfully");
  } catch (error) {
    console.error("[DELETE /api/properties/[id]]", error);
    return apiError("Failed to delete property", 500);
  }
}
