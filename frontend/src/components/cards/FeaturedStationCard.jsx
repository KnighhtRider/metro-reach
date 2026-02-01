import { Link } from "react-router-dom";

export default function FeaturedStationCard({ id, name, line, img, price }) {
  return (
    <Link
      to={`/stations/${id}`}
      className="group block bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition"
    >
      <div
        className="h-44 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
        style={{ backgroundImage: `url(${img})` }}
      />

      <div className="p-4">
        <div className="flex justify-between">
          <div className="font-medium">{name}</div>
          <div className="text-sm text-gray-500">{line}</div>
        </div>

        <div className="mt-2 text-sm text-gray-600">
          Starting at{" "}
          <span className="font-semibold">{price}</span>
        </div>
      </div>
    </Link>
  );
}
