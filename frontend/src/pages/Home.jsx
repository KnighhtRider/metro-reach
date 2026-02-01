import React from "react";
import { Link } from "react-router-dom";
import FeaturedStationCard from "../components/cards/FeaturedStationCard";
import PrimaryCTA from "../components/cta/PrimaryCTA";
import banner1 from "../assets/banners/banner1.webp";

export default function Home() {
  const featured = [
    {
      id: 1,
      name: "Rajiv Chowk",
      line: "Yellow",
      img: "https://source.unsplash.com/1200x800/?rajivchowk,metro",
      price: "₹45,000",
    },
    {
      id: 2,
      name: "Hauz Khas",
      line: "Yellow",
      img: "https://source.unsplash.com/1200x800/?hauzkhas,metro",
      price: "₹30,000",
    },
    {
      id: 3,
      name: "Central Secretariat",
      line: "Yellow",
      img: "https://source.unsplash.com/1200x800/?centralsecretariat,metro",
      price: "₹40,000",
    },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[58vh] lg:h-[66vh] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105 transition-transform duration-[1200ms]"
          style={{ backgroundImage: `url(${banner1})` }}
        />
        <div className="absolute inset-0 bg-black/40" />

        <div className="relative max-w-7xl mx-auto px-6 h-full flex items-center">
          <div className="text-white max-w-2xl animate-fadeInUp">
            <h1 className="text-3xl md:text-5xl font-bold leading-tight">
              Delhi Metro Advertising — Reach Millions
            </h1>

            <p className="mt-3 text-lg md:text-xl opacity-90">
              Discover high-impact formats, station-level pricing, and campaign
              planning in minutes.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/stations"
                className="bg-red-600 text-white px-5 py-3 rounded-lg font-medium hover:bg-red-700 transition"
              >
                Browse Inventory
              </Link>

              <Link
                to="/contact"
                className="border border-white px-5 py-3 rounded-lg font-medium hover:bg-white hover:text-red-600 transition"
              >
                Free Consultation
              </Link>
            </div>

            {/* <div className="mt-6 max-w-md">
              <div className="bg-white rounded-full p-3 flex items-center gap-3 shadow-md">
                <input
                  placeholder="Search station, line or format"
                  className="outline-none text-sm w-full text-gray-700"
                />
              </div>
            </div> */}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-6 mt-10">
        <div className="bg-white rounded-2xl shadow-sm p-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            ["5M+", "Daily Riders"],
            ["200+", "Stations"],
            ["25 min", "Avg Dwell Time"],
            ["390+ km", "Metro Network"],
          ].map(([value, label]) => (
            <div key={label}>
              <div className="text-4xl font-bold text-red-600">{value}</div>
              <div className="mt-1 font-medium text-gray-800">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Stations */}
      <section className="max-w-7xl mx-auto px-6 mt-10">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">
            Top Metro Stations for Advertising
          </h3>

          {/* THIS IS THE KEY WIRING */}
          <Link to="/stations" className="text-sm text-red-600">
            View all
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featured.map((station) => (
            <FeaturedStationCard key={station.id} {...station} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <PrimaryCTA />

      {/* Animations */}
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeInUp {
          animation: fadeInUp 700ms ease-out both;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-fadeInUp {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
