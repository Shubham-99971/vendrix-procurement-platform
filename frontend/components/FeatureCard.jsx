export default function FeatureCard({ title, description }) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md">
      <h3 className="text-xl font-semibold text-gray-900">{title}</h3>

      <p className="mt-3 text-sm leading-6 text-gray-600">{description}</p>
    </div>
  );
}
