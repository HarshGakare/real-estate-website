import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Property from "@/models/Property";
import Agent from "@/models/Agent";
import Inquiry from "@/models/Inquiry";
import Lead from "@/models/Lead";
import { apiSuccess, apiError } from "@/lib/apiResponse";
import { requireAdmin } from "@/lib/requireAdmin";

export async function GET() {
  const session = await requireAdmin();
  if (session instanceof NextResponse) return session;

  try {
    await connectDB();

    const [
      totalProperties,
      publishedProperties,
      totalAgents,
      totalInquiries,
      newInquiries,
      totalLeads,
      newLeads,
      propertiesByStatus,
      propertiesByType,
      recentInquiries,
      recentLeads,
    ] = await Promise.all([
      Property.countDocuments(),
      Property.countDocuments({ isPublished: true }),
      Agent.countDocuments({ isActive: true }),
      Inquiry.countDocuments(),
      Inquiry.countDocuments({ status: "new" }),
      Lead.countDocuments(),
      Lead.countDocuments({ status: "new" }),
      Property.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]),
      Property.aggregate([{ $group: { _id: "$propertyType", count: { $sum: 1 } } }]),
      Inquiry.find().sort({ createdAt: -1 }).limit(5).populate("property", "title").lean(),
      Lead.find().sort({ createdAt: -1 }).limit(5).populate("property", "title").lean(),
    ]);

    return apiSuccess({
      totals: {
        properties: totalProperties,
        publishedProperties,
        agents: totalAgents,
        inquiries: totalInquiries,
        newInquiries,
        leads: totalLeads,
        newLeads,
      },
      propertiesByStatus,
      propertiesByType,
      recentInquiries,
      recentLeads,
    });
  } catch (error) {
    console.error("[GET /api/admin/dashboard]", error);
    return apiError("Failed to fetch dashboard stats", 500);
  }
}
