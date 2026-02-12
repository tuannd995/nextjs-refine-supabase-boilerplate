import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { createRouteHandlerClient } from "@/lib/supabase-route-handler";

/**
 * Server-side OAuth initiation. Stores PKCE code verifier in cookies
 * so the callback can exchange the code for a session.
 */
export async function GET(request: NextRequest) {
  const { supabase, cookiesToSet } = createRouteHandlerClient(request);
  const origin = request.nextUrl.origin;

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${origin}/auth/callback`,
    },
  });

  if (error) {
    return NextResponse.redirect(`${origin}/admin/login?error=${encodeURIComponent(error.message)}`);
  }

  if (!data?.url) {
    return NextResponse.redirect(`${origin}/admin/login?error=No+auth+URL`);
  }

  const response = NextResponse.redirect(data.url);
  cookiesToSet.forEach(({ name, value, options }) =>
    response.cookies.set(name, value, options as Parameters<NextResponse["cookies"]["set"]>[2])
  );
  return response;
}
