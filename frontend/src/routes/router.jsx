import { createBrowserRouter } from "react-router-dom";
import PublicLayout from "../layouts/PublicLayout";
import AdminLayout from "../layouts/AdminLayout";

import Home from "../pages/Home";
import StationDetails from "../pages/StationDetails";
import AdminLogin from "../pages/AdminLogin";
import AdminDashboard from "../pages/AdminDashboard";
import Stations from "../pages/Stations";
import AdOptionDetails from "../pages/AdOptionDetails";
import Contact from "../pages/Contact";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <PublicLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "stations/:id", element: <StationDetails /> },
      { path: "stations/:id/ad-options/:type", element: <AdOptionDetails />},
      { path: "stations", element: <Stations /> },
      { path: "contact", element: <Contact /> },
    ],
  },
  {
    path: "/admin",
    children: [
      { path: "login", element: <AdminLogin /> },
      {
        element: <AdminLayout />,
        children: [
          { path: "dashboard", element: <AdminDashboard /> }
        ],
      },
    ],
  },
]);
