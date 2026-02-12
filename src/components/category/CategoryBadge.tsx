import Link from "next/link";
import type { Category } from "@/types/database";

interface CategoryBadgeProps {
  category: Category;
  className?: string;
}

export function CategoryBadge({
  category,
  className = "",
}: CategoryBadgeProps) {
  return (
    <Link
      href={`/category/${category.slug}`}
      className={`inline-flex items-center rounded-lg bg-neutral-100 px-2.5 py-0.5 text-xs font-medium text-neutral-700 transition hover:bg-neutral-200 ${className}`}
    >
      {category.name}
    </Link>
  );
}
