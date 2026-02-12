import Link from "next/link";
import { getPosts } from "@/lib/data";
import { PostCard } from "@/components/post/PostCard";

export default async function HomePage() {
  const posts = await getPosts({ limit: 6 });

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
      <section className="mb-16 text-center">
        <h1 className="mb-4 text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
          Welcome to the Blog
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-neutral-600">
          A minimal, clean space for ideas. Explore the latest posts below.
        </p>
      </section>

      <section>
        <h2 className="mb-8 text-2xl font-semibold text-neutral-900">
          Latest posts
        </h2>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
        {posts.length === 0 && (
          <p className="text-neutral-500">No posts yet. Check back soon.</p>
        )}
      </section>
    </div>
  );
}
