import { createServerClient } from "@supabase/ssr";
import type { NextRequest } from "next/server";

/**
 * Create a Supabase client for use in Route Handlers (e.g. auth callback).
 * Stores code verifier and session in cookies so PKCE works across the OAuth redirect.
 */
export function createRouteHandlerClient(request: NextRequest) {
  const cookiesToSet: Array<{ name: string; value: string; options: Record<string, unknown> }> = [];

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(toSet) {
          toSet.forEach((c) => cookiesToSet.push({ ...c, options: c.options ?? {} }));
        },
      },
    }
  );

  return { supabase, cookiesToSet };
}
