import express from "express";
import authRoutes from "./modules/auth/auth.routes.js";
import stationRoutes from "./modules/stations/station.routes.js";
import inventoryRoutes from "./modules/inventory/inventory.routes.js";
import pricingRoutes from "./modules/pricing/pricing.routes.js";
import leadRoutes from "./modules/leads/lead.routes.js";


const router = express.Router();

router.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    uptime: process.uptime(),
    timestamp: new Date(),
  });
});

router.use("/admin", authRoutes);
router.use("/stations", stationRoutes);
router.use("/inventory", inventoryRoutes);
router.use("/pricing", pricingRoutes);
router.use("/leads", leadRoutes);

export default router;
