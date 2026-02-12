"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Refine } from "@refinedev/core";
import { ThemedLayout } from "@refinedev/antd";
import routerProvider from "@refinedev/nextjs-router/app";
import { dataProvider } from "@refinedev/supabase";
import { createClient } from "@/lib/supabase";
import { authProvider } from "@/lib/auth-provider";
import { Authenticated } from "@refinedev/core";
import { AdminLoginPage } from "./AdminLoginPage";
import "@refinedev/antd/dist/reset.css";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isLoginPage = pathname === "/admin/login";
  const [supabaseClient, setSupabaseClient] = useState<ReturnType<
    typeof createClient
  > | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSupabaseClient(createClient());
  }, []);

  if (!supabaseClient) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
        }}
      >
        Loading...
      </div>
    );
  }

  return (
    <Refine
      routerProvider={routerProvider}
      dataProvider={dataProvider(supabaseClient)}
      authProvider={authProvider}
      resources={[
        {
          name: "posts",
          list: "/admin/posts",
          create: "/admin/posts/create",
          edit: "/admin/posts/edit/:id",
          meta: { label: "Post" },
        },
        {
          name: "categories",
          list: "/admin/categories",
          create: "/admin/categories/create",
          edit: "/admin/categories/edit/:id",
          meta: { label: "Category" },
        },
      ]}
      options={{ syncWithLocation: true }}
    >
      {isLoginPage ? (
        <AdminLoginPage />
      ) : (
        <Authenticated key="admin-authenticated" fallback={<AdminLoginPage />}>
          <ThemedLayout>{children}</ThemedLayout>
        </Authenticated>
      )}
    </Refine>
  );
}
