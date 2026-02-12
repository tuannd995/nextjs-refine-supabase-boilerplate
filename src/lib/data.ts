import { createServerSupabaseClient } from "./supabase-server";
import { mockCategories, mockPosts } from "./mock-data";
import type { Category, Post } from "@/types/database";

const USE_MOCK = !process.env.NEXT_PUBLIC_SUPABASE_URL;

export async function getCategories(): Promise<Category[]> {
  if (USE_MOCK) return mockCategories;
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .order("name");
  if (error) throw error;
  return data ?? [];
}

export async function getCategoryBySlug(
  slug: string
): Promise<Category | null> {
  if (USE_MOCK) return mockCategories.find((c) => c.slug === slug) ?? null;
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .eq("slug", slug)
    .single();
  if (error && error.code !== "PGRST116") throw error;
  return data;
}

export async function getPosts(options?: {
  categorySlug?: string;
  limit?: number;
}): Promise<Post[]> {
  if (USE_MOCK) {
    let posts = [...mockPosts];
    if (options?.categorySlug) {
      posts = posts.filter((p) => p.category?.slug === options.categorySlug);
    }
    if (options?.limit) posts = posts.slice(0, options.limit);
    return posts;
  }
  const supabase = await createServerSupabaseClient();
  let query = supabase
    .from("posts")
    .select("*, category:categories(*)")
    .eq("is_published", true)
    .order("created_at", { ascending: false });
  if (options?.categorySlug) {
    const { data: cat } = await supabase
      .from("categories")
      .select("id")
      .eq("slug", options.categorySlug)
      .single();
    if (cat) query = query.eq("category_id", cat.id);
  }
  if (options?.limit) query = query.limit(options.limit);
  const { data, error } = await query;
  if (error) throw error;
  return (data ?? []) as Post[];
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  if (USE_MOCK) {
    const post = mockPosts.find((p) => p.slug === slug) ?? null;
    return post ?? null;
  }
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("posts")
    .select("*, category:categories(*)")
    .eq("slug", slug)
    .eq("is_published", true)
    .single();
  if (error && error.code !== "PGRST116") throw error;
  return data as Post | null;
}
