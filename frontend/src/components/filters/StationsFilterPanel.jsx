export default function StationsFilterPanel() {
    return (
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold">Filters</h3>
          <button className="text-sm text-red-500 hover:underline">
            Clear All Filters
          </button>
        </div>
  
        {/* Filter Sections */}
        {[
          "Ad Options",
          "Metro Lines",
          "Station Audiences",
          "Station Types",
        ].map((label) => (
          <div
            key={label}
            className="flex items-center justify-between py-4 border-b last:border-b-0 cursor-pointer"
          >
            <span className="text-gray-800 font-medium">{label}</span>
            <span className="text-gray-400 text-lg">›</span>
          </div>
        ))}
      </div>
    );
  }
  