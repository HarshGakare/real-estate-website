import twilio from "twilio";

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const fromNumber = process.env.TWILIO_PHONE_NUMBER;

let client: ReturnType<typeof twilio> | null = null;

function getClient() {
  if (!accountSid || !authToken) {
    throw new Error(
      "Missing TWILIO_ACCOUNT_SID or TWILIO_AUTH_TOKEN environment variable."
    );
  }
  if (!client) {
    client = twilio(accountSid, authToken);
  }
  return client;
}

export async function sendSms(to: string, body: string) {
  if (!fromNumber) {
    throw new Error("Missing TWILIO_PHONE_NUMBER environment variable.");
  }

  try {
    const message = await getClient().messages.create({
      to,
      from: fromNumber,
      body,
    });
    return { success: true, sid: message.sid };
  } catch (error) {
    console.error("[sendSms] Failed to send SMS:", error);
    return { success: false, error };
  }
}

export function otpSmsBody(code: string, expiryMinutes: number): string {
  return `Your verification code is ${code}. It expires in ${expiryMinutes} minutes. Do not share this code with anyone.`;
}
