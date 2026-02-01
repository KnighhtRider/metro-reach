import { Link } from "react-router-dom";

export default function StationCard({ station }) {
  return (
    <Link
      to={`/stations/${station.id}`}
      className="block bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition"
    >
      {/* Image / Placeholder */}
      <div
        className="relative h-44 flex items-center justify-center text-white text-2xl font-light"
        style={{ backgroundColor: station.bg }}
      >
        800 × 600

        {/* Top-right tags */}
        <div className="absolute top-3 right-3 flex gap-2">
          {station.topTags.map((tag) => (
            <span
              key={tag}
              className="bg-black/80 text-white text-xs px-3 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Bottom tags */}
        <div className="absolute bottom-3 left-3 flex gap-2 flex-wrap">
          {station.audiences.map((aud) => (
            <span
              key={aud}
              className="bg-red-600 text-white text-xs px-3 py-1 rounded-full"
            >
              {aud}
            </span>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-lg font-semibold">{station.name}</h3>

        <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
          {station.lines.map((line) => (
            <div key={line.name} className="flex items-center gap-2">
              <span className={`w-3 h-3 rounded-full ${line.color}`} />
              {line.name}
            </div>
          ))}
        </div>

        <p className="text-sm text-gray-600 mt-3">
          Footfall:{" "}
          <span className="font-medium text-gray-900">
            {station.footfall}
          </span>
        </p>

        <div className="mt-5">
          <p className="text-sm text-gray-500">Starting at</p>
          <p className="text-lg font-semibold">
            {station.price}{" "}
            <span className="text-sm font-normal text-gray-600">
              / unit / month
            </span>
          </p>
        </div>
      </div>
    </Link>
  );
}
