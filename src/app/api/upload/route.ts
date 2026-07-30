import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import cloudinary from "@/lib/cloudinary";
import PropertyImage from "@/models/PropertyImage";
import { apiSuccess, apiError } from "@/lib/apiResponse";
import { requireAdmin } from "@/lib/requireAdmin";
import { Readable } from "stream";

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];


export async function POST(request: NextRequest) {
  const session = await requireAdmin();
  if (session instanceof NextResponse) return session;

  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return apiError("No file provided", 400);
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      return apiError("Only JPEG, PNG, and WEBP images are allowed", 400);
    }

    if (file.size > MAX_FILE_SIZE) {
      return apiError("File size must be under 10MB", 400);
    }



const arrayBuffer = await file.arrayBuffer();
const buffer = Buffer.from(arrayBuffer);

const uploadResult = await new Promise<any>((resolve, reject) => {
  const uploadStream = cloudinary.uploader.upload_stream(
    {
      folder: "real-estate",
      resource_type: "image",
      transformation: [
        { width: 1920, height: 1080, crop: "limit", quality: "auto:best" },
      ],
    },
    (error, result) => {
      if (error) return reject(error);
      resolve(result);
    }
  );

  Readable.from(buffer).pipe(uploadStream);
});

    await connectDB();
    await PropertyImage.create({
      url: uploadResult.secure_url,
      publicId: uploadResult.public_id,
      width: uploadResult.width,
      height: uploadResult.height,
      format: uploadResult.format,
      bytes: uploadResult.bytes,
      uploadedBy: session.userId,
    });

    return apiSuccess(
      {
        url: uploadResult.secure_url,
        publicId: uploadResult.public_id,
        width: uploadResult.width,
        height: uploadResult.height,
      },
      "Image uploaded successfully",
      201
    );
  } catch (error) {
    console.error("[POST /api/upload]", error);
    return apiError("Failed to upload image", 500);
  }
}


export async function DELETE(request: NextRequest) {
  const session = await requireAdmin();
  if (session instanceof NextResponse) return session;

  try {
    const { searchParams } = new URL(request.url);
    const publicId = searchParams.get("publicId");

    if (!publicId) {
      return apiError("publicId query parameter is required", 400);
    }

    await cloudinary.uploader.destroy(publicId);

    await connectDB();
    await PropertyImage.deleteOne({ publicId });

    return apiSuccess(null, "Image deleted successfully");
  } catch (error) {
    console.error("[DELETE /api/upload]", error);
    return apiError("Failed to delete image", 500);
  }
}
