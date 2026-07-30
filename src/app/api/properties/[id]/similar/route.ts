import { NextRequest } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/lib/db";
import Property from "@/models/Property";
import { apiSuccess, apiError } from "@/lib/apiResponse";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    await connectDB();
    const { id } = await params;

    const query = mongoose.Types.ObjectId.isValid(id) ? { _id: id } : { slug: id };
    const property = await Property.findOne(query).lean();

    if (!property) {
      return apiError("Property not found", 404);
    }

    const similar = await Property.find({
      _id: { $ne: property._id },
      isPublished: true,
      $or: [
        { "location.city": property.location.city },
        { propertyType: property.propertyType },
      ],
    })
      .populate("agent", "name profileImage")
      .sort({ createdAt: -1 })
      .limit(4)
      .lean();

    return apiSuccess(similar);
  } catch (error) {
    console.error("[GET /api/properties/[id]/similar]", error);
    return apiError("Failed to fetch similar properties", 500);
  }
}
