import { Outlet } from "react-router-dom";
import Header from "../components/header/Header";

export default function PublicLayout() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <Header />

      <main>
        <Outlet />
      </main>

      <footer className="mt-12 text-sm text-gray-600 max-w-7xl mx-auto px-6 py-6">
        <div className="flex flex-col md:flex-row justify-between gap-4">
          <div>© AAL — All rights reserved</div>
          <div className="flex gap-4">
            <a href="#" className="hover:underline">
              Privacy
            </a>
            <a href="#" className="hover:underline">
              Terms
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
