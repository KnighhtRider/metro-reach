import { useParams, Link } from "react-router-dom";

export default function StationDetails() {
  const { id } = useParams();

  // Static for now (API later)
  const station = {
    id: 1,
    name: "Rajiv Chowk",
    lines: ["Yellow", "Blue"],
    footfall: "~5,20,000 riders/day",
    totalUnits: 100,
  };

  const adOptions = [
    {
      title: "Backlit Panels",
      price: "₹1500 / unit / day",
      units: 22,
    },
    {
      title: "Ambient Lit Panels",
      price: "₹2000 / unit / day",
      units: 15,
    },
    {
      title: "Promotional Spaces",
      price: "₹1400 / unit / day",
      units: 20,
    },
  ];

  return (
    <div className="bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-500 mb-6">
          <Link to="/" className="hover:underline">Home</Link> ›{" "}
          <Link to="/stations" className="hover:underline">Catalogue</Link> ›{" "}
          <span className="text-gray-900 font-medium">
            {station.name}
          </span>
        </nav>

        <h1 className="text-3xl font-bold mb-8">
          Metro Advertising in {station.name}
        </h1>

        <div className="grid grid-cols-12 gap-8">
          {/* LEFT CONTENT */}
          <div className="col-span-12 lg:col-span-8 space-y-8">
            {/* Station Summary Card */}
            <div className="bg-white rounded-2xl shadow-sm p-6 flex gap-6 items-center">
              <div className="w-48 h-32 rounded-xl bg-[#5A9EA0] flex items-center justify-center text-white text-2xl font-light">
                800 × 600
              </div>

              <div className="flex-1">
                <h2 className="text-xl font-semibold">{station.name}</h2>
                <p className="text-gray-600 mt-1">
                  {station.lines.join(", ")} • {station.footfall}
                </p>
              </div>

              <div className="text-right">
                <p className="text-sm text-gray-500">Total Units</p>
                <p className="text-xl font-semibold">
                  {station.totalUnits}
                </p>
              </div>
            </div>

            {/* Available Ad Options */}
            <section>
              <h2 className="text-xl font-semibold mb-4">
                Available Ad Options
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {adOptions.map((opt) => (
                  <div
                    key={opt.title}
                    className="bg-white rounded-2xl shadow-sm overflow-hidden"
                  >
                    <div className="h-40 bg-gray-300 flex items-center justify-center text-white text-xl">
                      600 × 400
                    </div>

                    <div className="p-5">
                      <h3 className="text-lg font-semibold">
                        {opt.title}
                      </h3>

                      <p className="text-sm text-gray-600 mt-2">
                        Starting Price:{" "}
                        <span className="font-medium text-gray-900">
                          {opt.price}
                        </span>
                      </p>

                      <p className="text-sm text-gray-600 mt-1">
                        Total Units:{" "}
                        <span className="font-medium text-gray-900">
                          {opt.units}
                        </span>
                      </p>

                      <Link
                        to={`/stations/${id}/ad-options/${opt.title
                          .toLowerCase()
                          .replace(/\s+/g, "-")}`}
                        className="block mt-4 w-full bg-red-600 text-white py-2 rounded-lg text-center font-medium hover:bg-red-700 transition"
                      >
                        View Inventory
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Location */}
            <section className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="text-lg font-semibold mb-4">
                Location & Nearby
              </h3>
              <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center text-gray-500">
                Map placeholder
              </div>
            </section>

            {/* Why Advertise */}
            <section className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="text-lg font-semibold mb-4">
                Why Advertise at {station.name}?
              </h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Central Business District visibility and repeat impressions.</li>
                <li>High traffic and commuter engagement.</li>
                <li>Strong weekend retail footfall nearby.</li>
              </ul>
            </section>
          </div>

          {/* RIGHT FIXED FORM */}
          <aside className="col-span-12 lg:col-span-4">
            <div className="sticky top-24 bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-lg font-semibold mb-4">
                Interested in advertising at {station.name}?
              </h3>

              <form className="space-y-4">
                <input
                  type="text"
                  placeholder="Name"
                  className="w-full border rounded-lg px-4 py-3"
                />
                <input
                  type="text"
                  placeholder="Company"
                  className="w-full border rounded-lg px-4 py-3"
                />
                <input
                  type="email"
                  placeholder="Work Email"
                  className="w-full border rounded-lg px-4 py-3"
                />
                <input
                  type="tel"
                  placeholder="Phone"
                  className="w-full border rounded-lg px-4 py-3"
                />

                <button
                  type="button"
                  className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition"
                >
                  Request Quote
                </button>
              </form>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}