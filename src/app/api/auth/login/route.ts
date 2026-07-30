import { NextRequest } from "next/server";
import connectDB from "@/lib/db";
import User from "@/models/User";
import { loginSchema } from "@/lib/validations/auth";
import { apiSuccess, apiError } from "@/lib/apiResponse";
import { createOtp, otpEmailTemplate } from "@/lib/otp";
import { sendEmail } from "@/lib/mailer";


const loginAttempts = new Map<string, { count: number; resetAt: number }>();
const MAX_ATTEMPTS_PER_WINDOW = 5;
const WINDOW_MS = 15 * 60 * 1000; // 15 minutes

function isRateLimited(email: string): boolean {
  const record = loginAttempts.get(email);
  const now = Date.now();

  if (!record || record.resetAt < now) {
    loginAttempts.set(email, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }

  if (record.count >= MAX_ATTEMPTS_PER_WINDOW) {
    return true;
  }

  record.count += 1;
  return false;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      return apiError("Invalid input", 422, parsed.error.flatten().fieldErrors);
    }

    const { email, password } = parsed.data;

    if (isRateLimited(email)) {
      return apiError(
        "Too many login attempts. Please try again in 15 minutes.",
        429
      );
    }

    await connectDB();

    const user = await User.findOne({ email, isActive: true }).select("+password");


    if (!user || !(await user.comparePassword(password))) {
      return apiError("Invalid email or password", 401);
    }

    const code = await createOtp(email, "admin-login");

    const emailResult = await sendEmail({
      to: email,
      subject: "Your Admin Login Verification Code",
      html: otpEmailTemplate(code, "admin-login"),
    });

    if (!emailResult.success) {
      return apiError("Failed to send verification code. Please try again.", 500);
    }

    return apiSuccess(
      { email },
      "Verification code sent to your email. Please check your inbox."
    );
  } catch (error) {
    console.error("[POST /api/auth/login]", error);
    return apiError("Something went wrong. Please try again.", 500);
  }
}
