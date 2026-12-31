import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50 px-6 py-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 sm:flex-row">
          {/* Website Name */}
          <div>
            <h2 className="text-xl font-bold text-gray-900">Vendrix</h2>
            <p className="mt-2 text-sm text-gray-600">
              Simplifying procurement management.
            </p>
          </div>

          {/* Footer Links */}
          <div className="flex flex-wrap gap-5 text-sm text-gray-700">
            <Link href="/">Home</Link>
            <Link href="/vendors">Vendors</Link>
            <Link href="/dashboard">Dashboard</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/help">Help</Link>
          </div>
        </div>

        {/* Copyright and Social Links */}
        <div className="mt-8 flex flex-col justify-between gap-4 border-t border-gray-200 pt-5 text-sm text-gray-500 sm:flex-row">
          <p>© 2026 Vendrix. All rights reserved.</p>

          <div className="flex gap-5">
            <span>LinkedIn</span>
            <span>Instagram</span>
            <span>X</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
