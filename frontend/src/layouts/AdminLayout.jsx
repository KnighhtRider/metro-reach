import { Outlet, Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function AdminLayout() {
    const { isAuthenticated } = useAuth();

    if (!isAuthenticated) {
        return <Navigate to="/admin/login" replace />;
    }

    return (
        <div className="min-h-screen flex">
            {/* Sidebar */}
            <aside className="w-64 bg-gray-900 text-white p-5">
                <h2 className="text-lg font-bold mb-6">Admin Panel</h2>
                <nav className="space-y-3 text-sm">
                    <p className="cursor-pointer hover:text-blue-400">Dashboard</p>
                    <p className="cursor-pointer hover:text-blue-400">Stations</p>
                    <p className="cursor-pointer hover:text-blue-400">Inventory</p>
                    <p className="cursor-pointer hover:text-blue-400">Leads</p>
                </nav>
            </aside>

            {/* Content */}
            <main className="flex-1 bg-gray-100 p-6">
                <Outlet />
            </main>
        </div>
    );
}
