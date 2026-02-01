import { Outlet } from "react-router-dom";

export default function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white shadow px-6 py-4">
        <h1 className="text-xl font-semibold text-blue-600">
          Metro Reach
        </h1>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-6">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-gray-100 text-center py-3 text-sm text-gray-500">
        © {new Date().getFullYear()} Metro Reach
      </footer>
    </div>
  );
}
