import { notFound } from "next/navigation";
import { getCategoryBySlug, getPosts } from "@/lib/data";
import { PostCard } from "@/components/post/PostCard";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) return { title: "Category not found" };
  return { title: category.name, description: `Posts in ${category.name}` };
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) notFound();

  const posts = await getPosts({ categorySlug: slug });

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
      <h1 className="mb-8 text-3xl font-bold tracking-tight text-neutral-900">
        {category.name}
      </h1>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
      {posts.length === 0 && (
        <p className="text-neutral-500">No posts in this category yet.</p>
      )}
    </div>
  );
}
