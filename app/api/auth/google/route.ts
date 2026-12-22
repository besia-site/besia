import { NextResponse, type NextRequest } from "next/server";
import { getConsentUrl } from "@/lib/google-calendar";

/**
 * GET /api/auth/google — démarre le flux OAuth 2.0 Google Calendar.
 * Sans configuration, redirige proprement vers /agenda avec un message.
 */
export function GET(request: NextRequest) {
  const configured = Boolean(
    process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET,
  );

  if (!configured) {
    return NextResponse.redirect(
      new URL("/agenda?google=non-configuré", request.nextUrl.origin),
    );
  }

  const origin = request.nextUrl.origin;
  const state = Math.random().toString(36).slice(2);
  return NextResponse.redirect(getConsentUrl(origin, state));
}