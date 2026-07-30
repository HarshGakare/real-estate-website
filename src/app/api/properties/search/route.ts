import { NextRequest } from "next/server";
import connectDB from "@/lib/db";
import Property from "@/models/Property";
import { propertySearchSchema } from "@/lib/validations/property";
import { apiSuccess, apiError } from "@/lib/apiResponse";
import type { FilterQuery } from "mongoose";
import type { IProperty } from "@/models/Property";


export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const parsed = propertySearchSchema.safeParse(
      Object.fromEntries(searchParams.entries())
    );

    if (!parsed.success) {
      return apiError("Invalid search parameters", 422, parsed.error.flatten().fieldErrors);
    }

    const {
      keyword,
      city,
      propertyType,
      status,
      minPrice,
      maxPrice,
      bedrooms,
      bathrooms,
      kitchen,
      minArea,
      maxArea,
      sortBy,
      page,
      limit,
    } = parsed.data;

    const filter: FilterQuery<IProperty> = { isPublished: true };

    if (keyword) {
      filter.$text = { $search: keyword };
    }
    if (city) {
      filter["location.city"] = { $regex: city, $options: "i" };
    }
    if (propertyType) {
      filter.propertyType = propertyType;
    }
    if (status) {
      filter.status = status;
    }
    if (bedrooms !== undefined) {
      filter.bedrooms = { $gte: bedrooms };
    }
    if (bathrooms !== undefined) {
      filter.bathrooms = { $gte: bathrooms };
    }
    if (kitchen !== undefined) {
      filter.kitchen = { $gte: kitchen };
    }
    if (minPrice !== undefined || maxPrice !== undefined) {
      filter.price = {};
      if (minPrice !== undefined) filter.price.$gte = minPrice;
      if (maxPrice !== undefined) filter.price.$lte = maxPrice;
    }
    if (minArea !== undefined || maxArea !== undefined) {
      filter.area = {};
      if (minArea !== undefined) filter.area.$gte = minArea;
      if (maxArea !== undefined) filter.area.$lte = maxArea;
    }

    const sortMap: Record<string, Record<string, 1 | -1>> = {
      newest: { createdAt: -1 },
      "price-asc": { price: 1 },
      "price-desc": { price: -1 },
    };

    const skip = (page - 1) * limit;

    const [properties, total] = await Promise.all([
      Property.find(filter)
        .populate("agent", "name email phone profileImage")
        .sort(sortMap[sortBy])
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
      appliedFilters: parsed.data,
    });
  } catch (error) {
    console.error("[GET /api/properties/search]", error);
    return apiError("Failed to search properties", 500);
  }
}
