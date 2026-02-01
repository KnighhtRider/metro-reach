import { Link } from "react-router-dom";

export default function PrimaryCTA() {
  return (
    <section className="max-w-7xl mx-auto px-6 mt-12">
      <div className="bg-red-600 text-white rounded-xl p-8 flex flex-col md:flex-row justify-between items-center gap-4 transition hover:shadow-lg">
        <div className="text-xl font-semibold">
          Ready to Plan Your Metro Campaign?
        </div>

        <div className="flex gap-3">
          <Link
            to="/contact"
            className="bg-white text-red-600 px-5 py-3 rounded-lg font-medium hover:bg-gray-100 transition"
          >
            Get Consultation
          </Link>

          <Link
            to="/stations"
            className="border border-white px-5 py-3 rounded-lg font-medium hover:bg-white hover:text-red-600 transition"
          >
            Browse Inventory
          </Link>
        </div>
      </div>
    </section>
  );
}
