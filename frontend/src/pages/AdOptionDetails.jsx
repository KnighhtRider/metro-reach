import { useParams, Link } from "react-router-dom";

export default function AdOptionDetails() {
  const { id, type } = useParams();

  const optionName = type
    .replace(/-/g, " ")
    .replace(/\b\w/g, (l) => l.toUpperCase());

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-500 mb-6">
          <Link to="/" className="hover:underline">Home</Link> ›{" "}
          <Link to="/stations" className="hover:underline">Catalogue</Link> ›{" "}
          <Link to={`/stations/${id}`} className="hover:underline">
            {id.replace(/-/g, " ")}
          </Link>{" "}
          › <span className="text-gray-900 font-medium">{optionName}</span>
        </nav>

        {/* Page Header */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold">
            {optionName} Advertising at {id.replace(/-/g, " ")}
          </h1>
          <p className="text-gray-600 max-w-3xl mt-3">
            High-visibility {optionName.toLowerCase()} placements designed to
            capture commuter attention and drive strong brand recall inside
            metro premises.
          </p>
        </div>

        <div className="grid grid-cols-12 gap-8">
          {/* LEFT CONTENT */}
          <div className="col-span-12 lg:col-span-8 space-y-8">
            {/* Hero Visual */}
            <section className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <div className="h-72 bg-gray-300 flex items-center justify-center text-white text-2xl">
                1200 × 600
              </div>

              <div className="p-6">
                <h2 className="text-xl font-semibold mb-3">
                  Why Choose {optionName}?
                </h2>

                <ul className="space-y-2 text-gray-700">
                  <li>• Premium placement with high dwell time visibility.</li>
                  <li>• Illuminated format ensuring brand recall day & night.</li>
                  <li>• Ideal for sustained and high-frequency campaigns.</li>
                  <li>• Available across key concourse & platform zones.</li>
                </ul>
              </div>
            </section>

            {/* Inventory Table */}
            <section className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="text-lg font-semibold mb-4">
                Available Inventory
              </h3>

              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-gray-500 border-b">
                      <th className="py-3">Location</th>
                      <th>Size</th>
                      <th>Visibility</th>
                      <th>Price / Day</th>
                      <th>Availability</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["Concourse Entry", "6×4 ft", "High", "₹1500", "Available"],
                      ["Platform Wall", "8×4 ft", "Very High", "₹1800", "Limited"],
                      ["Exit Zone", "6×3 ft", "Medium", "₹1200", "Available"],
                    ].map((row, i) => (
                      <tr key={i} className="border-b last:border-b-0">
                        <td className="py-3 font-medium text-gray-900">
                          {row[0]}
                        </td>
                        <td>{row[1]}</td>
                        <td>{row[2]}</td>
                        <td className="font-semibold">{row[3]}</td>
                        <td>
                          <span className="inline-block px-3 py-1 rounded-full text-xs bg-green-100 text-green-700">
                            {row[4]}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Guidelines */}
            <section className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="text-lg font-semibold mb-3">
                Creative Guidelines
              </h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>High-resolution artwork (300 DPI recommended).</li>
                <li>No political or prohibited content.</li>
                <li>Creative approval subject to authority guidelines.</li>
                <li>Installation timeline: 3–5 working days.</li>
              </ul>
            </section>
          </div>

          {/* RIGHT FIXED QUOTE FORM */}
          <aside className="col-span-12 lg:col-span-4">
            <div className="sticky top-24 bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-lg font-semibold mb-2">
                Get Pricing for {optionName}
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                Share your details and our media planning team will reach out.
              </p>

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

              <p className="text-xs text-gray-500 mt-4">
                Our team typically responds within 24 business hours.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
