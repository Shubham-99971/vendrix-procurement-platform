import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function Vendors() {
  return (
    <main className="flex min-h-screen flex-col bg-white">
      <Navbar />

      <section className="mx-auto w-full max-w-7xl flex-1 px-6 py-16">
        <h1 className="text-3xl font-bold text-gray-900">Vendor Management</h1>

        <p className="mt-4 text-gray-600">
          Manage and organize your suppliers in one place. View vendor details,
          search suppliers and keep their information updated.
        </p>
      </section>

      <Footer />
    </main>
  );
}
