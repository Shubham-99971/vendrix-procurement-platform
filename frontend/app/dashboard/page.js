import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function Dashboard() {
  return (
    <main className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <section className="mx-auto w-full max-w-7xl flex-1 px-6 py-16">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>

        <p className="mt-4 text-gray-600">
          Welcome to the Vendrix Dashboard. View your vendors, purchase
          requests, approvals and procurement activities in one place.
        </p>
      </section>

      <Footer />
    </main>
  );
}
