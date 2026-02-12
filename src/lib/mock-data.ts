import type { Category, Post } from "@/types/database";

export const mockCategories: Category[] = [
  {
    id: "1",
    name: "Technology",
    slug: "technology",
    created_at: new Date().toISOString(),
  },
  {
    id: "2",
    name: "Design",
    slug: "design",
    created_at: new Date().toISOString(),
  },
  {
    id: "3",
    name: "Business",
    slug: "business",
    created_at: new Date().toISOString(),
  },
];

export const mockPosts: Post[] = [
  {
    id: "1",
    title: "Getting Started with Next.js",
    slug: "getting-started-with-nextjs",
    excerpt:
      "Learn the basics of Next.js App Router and build your first application.",
    content:
      "<p>Next.js is a React framework that enables server-side rendering and static site generation.</p><p>With the App Router, you get layouts, loading states, and simplified data fetching.</p>",
    featured_image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80",
    category_id: "1",
    is_published: true,
    created_at: new Date().toISOString(),
    category: mockCategories[0],
  },
  {
    id: "2",
    title: "Modern UI Design Principles",
    slug: "modern-ui-design-principles",
    excerpt:
      "Key principles for creating clean, minimal interfaces that users love.",
    content:
      "<p>Minimal design focuses on clarity and purpose.</p><p>Use ample whitespace, consistent spacing, and a limited color palette.</p>",
    featured_image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
    category_id: "2",
    is_published: true,
    created_at: new Date().toISOString(),
    category: mockCategories[1],
  },
  {
    id: "3",
    title: "Building Scalable Products",
    slug: "building-scalable-products",
    excerpt: "How to structure your product and codebase for long-term growth.",
    content:
      "<p>Scalability starts with architecture.</p><p>Choose the right patterns early and keep your folder structure clean.</p>",
    featured_image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
    category_id: "3",
    is_published: true,
    created_at: new Date().toISOString(),
    category: mockCategories[2],
  },
  {
    id: "4",
    title: "TypeScript Best Practices",
    slug: "typescript-best-practices",
    excerpt: "Tips for writing maintainable TypeScript in large codebases.",
    content:
      "<p>TypeScript helps catch errors at compile time.</p><p>Define clear interfaces and avoid excessive use of any.</p>",
    featured_image: null,
    category_id: "1",
    is_published: true,
    created_at: new Date().toISOString(),
    category: mockCategories[0],
  },
];
