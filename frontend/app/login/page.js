import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function Login() {
  return (
    <main className="flex min-h-screen flex-col bg-white">
      <Navbar />

      <section className="mx-auto w-full max-w-7xl flex-1 px-6 py-16">
        <h1 className="text-3xl font-bold text-gray-900">Login</h1>

        <p className="mt-4 text-gray-600">
          Welcome to Vendrix. Sign in to access your procurement dashboard,
          manage vendors and track purchase requests.
        </p>
      </section>

      <Footer />
    </main>
  );
}
