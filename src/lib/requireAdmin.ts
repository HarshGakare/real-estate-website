import { NextResponse } from "next/server";
import { getSessionFromCookies, type SessionPayload } from "./auth";

export async function requireAdmin(): Promise<SessionPayload | NextResponse> {
  const session = await getSessionFromCookies();

  if (!session) {
    return NextResponse.json(
      { success: false, message: "Unauthorized. Please log in." },
      { status: 401 }
    );
  }

  return session;
}
