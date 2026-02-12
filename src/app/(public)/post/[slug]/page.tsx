import Image from "next/image";
import { notFound } from "next/navigation";
import { getPostBySlug } from "@/lib/data";
import { CategoryBadge } from "@/components/category/CategoryBadge";
import { PostContent } from "@/components/post/PostContent";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Post not found" };
  return { title: post.title, description: post.excerpt ?? undefined };
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
      {post.category && (
        <CategoryBadge category={post.category} className="mb-4" />
      )}
      <h1 className="mb-4 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
        {post.title}
      </h1>
      {post.featured_image && (
        <div className="relative mb-8 aspect-video w-full overflow-hidden rounded-xl bg-neutral-100">
          <Image
            src={post.featured_image}
            alt=""
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 768px"
          />
        </div>
      )}
      <PostContent content={post.content} />
    </article>
  );
}
