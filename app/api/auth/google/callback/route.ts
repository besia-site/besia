import { cookies } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { GCAL_COOKIE, exchangeCodeForTokens } from "@/lib/google-calendar";

/**
 * GET /api/auth/google/callback — Google redirige ici après consentement.
 * Échange le code contre un refresh token, le stocke dans un cookie httpOnly
 * (30 jours) puis redirige vers /agenda.
 *
 * ⚠️ Démo : le cookie suffit pour une session unique. En production, stocker
 * le refresh token côté serveur par utilisateur (voir README).
 */
export async function GET(request: NextRequest) {
  const origin = request.nextUrl.origin;
  const code = request.nextUrl.searchParams.get("code");
  const error = request.nextUrl.searchParams.get("error");

  if (error || !code) {
    return NextResponse.redirect(new URL("/agenda?google=refus", origin));
  }

  try {
    const tokens = await exchangeCodeForTokens(code, origin);
    if (!tokens.refreshToken) {
      return NextResponse.redirect(new URL("/agenda?google=refus", origin));
    }

    const cookieStore = await cookies();
    cookieStore.set(GCAL_COOKIE, tokens.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 30, // 30 jours
    });

    return NextResponse.redirect(new URL("/agenda?google=connecté", origin));
  } catch {
    return NextResponse.redirect(new URL("/agenda?google=erreur", origin));
  }
}