import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "About this blog",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
      <h1 className="mb-6 text-3xl font-bold tracking-tight text-neutral-900">
        About
      </h1>
      <div className="prose prose-neutral text-neutral-600">
        <p className="lead">
          This is a starter blog built with Next.js, Refine, and Supabase. It
          demonstrates a clean separation between a public-facing site and an
          admin CMS.
        </p>
        <p>
          The public site uses the App Router with server components for fast
          loads. The admin panel is powered by Refine with Supabase as the data
          provider, so you can manage categories and posts with a simple sidebar
          layout, tables, and forms.
        </p>
        <p>
          Authentication is handled by Supabase Auth with Google OAuth. The
          admin area is protected; only signed-in users can access it.
        </p>
      </div>
    </div>
  );
}
