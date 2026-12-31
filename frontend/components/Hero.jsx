import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-white px-6 py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
        {/* Left Side - Hero Content */}
        <div>
          <h1 className="max-w-xl text-4xl font-bold leading-tight text-gray-900 sm:text-5xl">
            Manage Procurement Easily
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-8 text-gray-600">
            A simple platform to manage vendors, purchase requests and approvals
            in one place.
          </p>

          <Link
            href="/login"
            className="mt-8 inline-block rounded-md border border-gray-900 bg-gray-900 px-7 py-3 font-medium text-white transition hover:bg-white hover:text-gray-900"
          >
            Get Started
          </Link>
        </div>

        {/* Right Side - Dashboard Preview */}
        <div className="rounded-xl border border-gray-300 bg-gray-50 p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-semibold text-gray-900">
            Dashboard Preview
          </h2>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-lg border border-gray-200 bg-white p-4">
              <p className="text-sm text-gray-500">Total Vendors</p>
              <p className="mt-2 text-2xl font-bold text-gray-900">24</p>
            </div>

            <div className="rounded-lg border border-gray-200 bg-white p-4">
              <p className="text-sm text-gray-500">Pending Requests</p>
              <p className="mt-2 text-2xl font-bold text-gray-900">12</p>
            </div>

            <div className="rounded-lg border border-gray-200 bg-white p-4">
              <p className="text-sm text-gray-500">Approved Requests</p>
              <p className="mt-2 text-2xl font-bold text-gray-900">18</p>
            </div>

            <div className="rounded-lg border border-gray-200 bg-white p-4">
              <p className="text-sm text-gray-500">Quotations Reviewed</p>
              <p className="mt-2 text-2xl font-bold text-gray-900">8</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
