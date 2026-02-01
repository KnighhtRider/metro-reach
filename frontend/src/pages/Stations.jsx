import StationCard from "../components/cards/StationCard";
import StationsFilterPanel from "../components/filters/StationsFilterPanel";

export default function Stations() {
  const stations = [
    {
      id: 1,
      name: "Rajiv Chowk",
      bg: "#5A9EA0",
      topTags: ["High Footfall", "Interchange"],
      audiences: ["Shopping", "Business", "Student"],
      lines: [
        { name: "Yellow", color: "bg-yellow-400" },
        { name: "Blue", color: "bg-blue-600" },
      ],
      footfall: "~5,20,000 riders/day",
      inventory: [
        "Backlit Panels",
        "Digital Screens",
        "Ambient Lit Panels",
        "Promotional Spaces",
      ],
      price: "₹45,000",
    },
    {
      id: 2,
      name: "Hauz Khas",
      bg: "#4B3A4B",
      topTags: ["Popular", "Interchange"],
      audiences: ["Residential", "Business", "Student"],
      lines: [
        { name: "Yellow", color: "bg-yellow-400" },
        { name: "Magenta", color: "bg-pink-500" },
      ],
      footfall: "~3,50,000 riders/day",
      inventory: [
        "Backlit Panels",
        "Digital Screens",
        "Promotional Spaces",
      ],
      price: "₹45,000",
    },
    {
      id: 3,
      name: "Kashmere Gate",
      bg: "#6A4A45",
      topTags: ["High Footfall", "Interchange"],
      audiences: ["Shopping", "Business", "Student"],
      lines: [
        { name: "Yellow", color: "bg-yellow-400" },
        { name: "Red", color: "bg-red-500" },
        { name: "Violet", color: "bg-purple-500" },
      ],
      footfall: "~4,80,000 riders/day",
      inventory: [
        "Digital Screens",
        "Ambient Lit Panels",
        "Pillars",
        "Promotional Spaces",
      ],
      price: "₹55,000",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-12 gap-8">
      {/* Filters */}
      <aside className="col-span-12 lg:col-span-3">
        <StationsFilterPanel />
      </aside>

      {/* Cards */}
      <section className="col-span-12 lg:col-span-9">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {stations.map((station) => (
            <StationCard key={station.id} station={station} />
          ))}
        </div>
      </section>
    </div>
  );
}
