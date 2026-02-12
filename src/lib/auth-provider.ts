import type { AuthProvider } from "@refinedev/core";
import { createClient } from "./supabase";

export const authProvider: AuthProvider = {
  login: async () => {
    // Use server-side OAuth so PKCE code verifier is stored in cookies
    // and available when Supabase redirects back to /auth/callback
    return { success: true, redirectTo: "/auth/login" };
  },
  logout: async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    return { success: true, redirectTo: "/admin/login" };
  },
  check: async () => {
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (user) return { authenticated: true };
    return { authenticated: false, redirectTo: "/admin/login", logout: true };
  },
  getIdentity: async () => {
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return null;
    return {
      id: user.id,
      name: user.user_metadata?.full_name ?? user.email ?? undefined,
      avatar: user.user_metadata?.avatar_url,
      email: user.email,
    };
  },
  onError: async (error) => {
    if (error?.status === 401) {
      return { logout: true, redirectTo: "/admin/login" };
    }
    return {};
  },
};
