import Link from "next/link";

export default function Navbar() {
  return (
    <header className="w-full border-b border-gray-200 bg-white">
      <nav
        className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-5 sm:flex-row"
        aria-label="Main navigation"
      >
        {/* Website Logo */}
        <Link href="/" className="text-2xl font-bold text-gray-900">
          Vendrix
        </Link>

        {/* Navigation Links */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-gray-700">
          <Link href="/" className="transition hover:text-black">
            Home
          </Link>

          <Link href="/vendors" className="transition hover:text-black">
            Vendors
          </Link>

          <Link href="/dashboard" className="transition hover:text-black">
            Dashboard
          </Link>

          <Link
            href="/login"
            className="rounded-md border border-gray-900 px-5 py-2 text-gray-900 transition hover:bg-gray-900 hover:text-white"
          >
            Login
          </Link>
        </div>
      </nav>
    </header>
  );
}
