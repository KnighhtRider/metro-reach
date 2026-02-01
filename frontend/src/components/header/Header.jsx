import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-4">
        
        {/* Logo → Home */}
        <Link to="/" className="flex items-center gap-3 shrink-0">
          <div className="w-10 h-10 rounded-lg bg-red-600 text-white flex items-center justify-center font-bold">
            AAL
          </div>
          <span className="font-semibold text-lg hidden sm:block">
            Delhi Metro Advertising
          </span>
        </Link>

        {/* Search (desktop only) */}
        <div className="flex-1 hidden md:block px-6">
          <input
            aria-label="Search"
            placeholder="Search stations, lines or formats"
            className="w-full rounded-full border border-gray-200 bg-white px-4 py-3 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-red-400 transition"
          />
        </div>

        {/* Contact Us → Contact Page */}
        <Link
          to="/contact"
          className="ml-auto bg-red-600 text-white font-medium px-4 py-2 rounded-lg shadow-sm hover:bg-red-700 transition"
        >
          Contact Us
        </Link>
      </div>
    </header>
  );
}
