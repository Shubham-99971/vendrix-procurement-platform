import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import FeatureCard from "../components/FeatureCard";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Core Features Section */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold text-gray-900">Core Features</h2>

            <p className="mt-3 text-gray-600">
              Everything You Need to Manage Procurement
            </p>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <FeatureCard
              title="Vendor Management"
              description="Add, manage and search supplier information."
            />

            <FeatureCard
              title="Purchase Request Management"
              description="Create and track business purchase requests."
            />

            <FeatureCard
              title="Approval Workflow"
              description="Review, approve or reject purchase requests."
            />

            <FeatureCard
              title="AI Quotation Extraction"
              description="Extract supplier details, quoted prices, delivery time and payment terms."
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}
