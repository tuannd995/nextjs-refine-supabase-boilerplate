import Image from "next/image";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { CategoryBadge } from "@/components/category/CategoryBadge";
import type { Post } from "@/types/database";

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  return (
    <Link href={`/post/${post.slug}`} className="block h-full">
      <Card
        as="article"
        className="h-full overflow-hidden transition-transform hover:-translate-y-0.5"
      >
        {post.featured_image && (
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-100">
            <Image
              src={post.featured_image}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
        )}
        <div className="p-5">
          {post.category && (
            <CategoryBadge category={post.category} className="mb-2" />
          )}
          <h2 className="mb-1.5 text-lg font-semibold text-neutral-900 line-clamp-2">
            {post.title}
          </h2>
          {post.excerpt && (
            <p className="text-sm text-neutral-600 line-clamp-2">
              {post.excerpt}
            </p>
          )}
        </div>
      </Card>
    </Link>
  );
}
