import otpGenerator from "otp-generator";
import Otp, { type OtpPurpose } from "@/models/Otp";

const OTP_LENGTH = Number(process.env.OTP_LENGTH) || 6;
const OTP_EXPIRY_MINUTES = Number(process.env.OTP_EXPIRY_MINUTES) || 5;
const MAX_ATTEMPTS = 5;

export function generateOtpCode(): string {
  return otpGenerator.generate(OTP_LENGTH, {
    digits: true,
    upperCaseAlphabets: false,
    lowerCaseAlphabets: false,
    specialChars: false,
  });
}

/**
 * Creates a fresh OTP for the given identifier + purpose, invalidating
 * any previous unused OTPs for that same pair so only the latest code works.
 */
export async function createOtp(
  identifier: string,
  purpose: OtpPurpose
): Promise<string> {
  const normalizedIdentifier = identifier.toLowerCase().trim();

  await Otp.deleteMany({ identifier: normalizedIdentifier, purpose, isUsed: false });

  const code = generateOtpCode();
  const expiresAt = new Date(Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000);

  await Otp.create({
    identifier: normalizedIdentifier,
    code,
    purpose,
    expiresAt,
  });

  return code;
}

export type VerifyOtpResult =
  | { success: true }
  | { success: false; reason: "not_found" | "expired" | "invalid" | "too_many_attempts" };

export async function verifyOtp(
  identifier: string,
  purpose: OtpPurpose,
  code: string
): Promise<VerifyOtpResult> {
  const normalizedIdentifier = identifier.toLowerCase().trim();

  const otpDoc = await Otp.findOne({
    identifier: normalizedIdentifier,
    purpose,
    isUsed: false,
  }).sort({ createdAt: -1 });

  if (!otpDoc) {
    return { success: false, reason: "not_found" };
  }

  if (otpDoc.expiresAt.getTime() < Date.now()) {
    return { success: false, reason: "expired" };
  }

  if (otpDoc.attempts >= MAX_ATTEMPTS) {
    return { success: false, reason: "too_many_attempts" };
  }

  if (otpDoc.code !== code) {
    otpDoc.attempts += 1;
    await otpDoc.save();
    return { success: false, reason: "invalid" };
  }

  otpDoc.isUsed = true;
  await otpDoc.save();

  return { success: true };
}

export function otpEmailTemplate(code: string, purpose: OtpPurpose): string {
  const heading =
    purpose === "admin-login" ? "Your Admin Login Code" : "Verify Your Phone Number";

  return `
  <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto; padding: 24px; border: 1px solid #e5e7eb; border-radius: 8px;">
    <h2 style="color: #1d4ed8; margin-bottom: 8px;">${heading}</h2>
    <p style="color: #374151; font-size: 15px;">Use the verification code below. It expires in ${OTP_EXPIRY_MINUTES} minutes.</p>
    <div style="font-size: 32px; font-weight: bold; letter-spacing: 8px; text-align: center; background: #f3f4f6; padding: 16px; border-radius: 6px; margin: 20px 0;">
      ${code}
    </div>
    <p style="color: #9ca3af; font-size: 13px;">If you didn't request this code, you can safely ignore this email.</p>
  </div>`;
}
