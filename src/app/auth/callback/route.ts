import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { createRouteHandlerClient } from "@/lib/supabase-route-handler";

/**
 * OAuth callback. Exchanges the code for a session using the code verifier
 * stored in cookies (from the server-side login route). Required for PKCE.
 */
export async function GET(request: NextRequest) {
  const { supabase, cookiesToSet } = createRouteHandlerClient(request);
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");
  const next = requestUrl.searchParams.get("next") ?? "/admin";
  const origin = requestUrl.origin;

  if (!code) {
    return NextResponse.redirect(`${origin}/admin/login?error=No+code`);
  }

  const { error } = await supabase.auth.exchangeCodeForSession(code);

  if (error) {
    return NextResponse.redirect(
      `${origin}/admin/login?error=${encodeURIComponent(error.message)}`
    );
  }

  const response = NextResponse.redirect(new URL(next, origin));
  cookiesToSet.forEach(({ name, value, options }) =>
    response.cookies.set(name, value, options as Parameters<NextResponse["cookies"]["set"]>[2])
  );
  return response;
}
