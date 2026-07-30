import { NextRequest } from "next/server";
import connectDB from "@/lib/db";
import User from "@/models/User";
import { verifyOtpSchema } from "@/lib/validations/auth";
import { apiSuccess, apiError } from "@/lib/apiResponse";
import { verifyOtp } from "@/lib/otp";
import { signSession, setSessionCookie } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = verifyOtpSchema.safeParse(body);

    if (!parsed.success) {
      return apiError("Invalid input", 422, parsed.error.flatten().fieldErrors);
    }

    const { email, code } = parsed.data;

    await connectDB();

    const user = await User.findOne({ email, isActive: true });
    if (!user) {
      return apiError("Invalid email or password", 401);
    }

    const result = await verifyOtp(email, "admin-login", code);

    if (!result.success) {
      const messages: Record<string, string> = {
        not_found: "No verification code found. Please log in again.",
        expired: "This code has expired. Please log in again.",
        invalid: "Incorrect verification code.",
        too_many_attempts: "Too many incorrect attempts. Please log in again.",
      };
      return apiError(messages[result.reason], 401);
    }

    user.lastLoginAt = new Date();
    await user.save();

    const token = await signSession({
      userId: user.id.toString(),
      email: user.email,
      role: user.role,
    });

    await setSessionCookie(token);

    return apiSuccess(
      { id: user.id, email: user.email, name: user.name, role: user.role },
      "Logged in successfully"
    );
  } catch (error) {
    console.error("[POST /api/auth/verify-otp]", error);
    return apiError("Something went wrong. Please try again.", 500);
  }
}
