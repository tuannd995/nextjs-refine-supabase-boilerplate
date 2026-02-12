import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200/80 bg-white/80 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="text-lg font-semibold text-neutral-900 transition hover:text-neutral-600"
        >
          Blog
        </Link>
        <nav className="flex items-center gap-6">
          <Link
            href="/"
            className="text-sm text-neutral-600 transition hover:text-neutral-900"
          >
            Home
          </Link>
          <Link
            href="/about"
            className="text-sm text-neutral-600 transition hover:text-neutral-900"
          >
            About
          </Link>
          <Link
            href="/admin"
            className="text-sm text-neutral-500 transition hover:text-neutral-700"
          >
            Admin
          </Link>
        </nav>
      </div>
    </header>
  );
}
