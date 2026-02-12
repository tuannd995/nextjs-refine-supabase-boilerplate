import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-neutral-50/50">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-neutral-500">
            © {new Date().getFullYear()} Blog. Built with Next.js.
          </p>
          <div className="flex gap-6">
            <Link
              href="/"
              className="text-sm text-neutral-500 transition hover:text-neutral-700"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="text-sm text-neutral-500 transition hover:text-neutral-700"
            >
              About
            </Link>
            <Link
              href="/admin"
              className="text-sm text-neutral-500 transition hover:text-neutral-700"
            >
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
