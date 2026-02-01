import express from "express";
import * as pricingController from "./pricing.controller.js";
import { authenticate } from "../../middlewares/auth.middleware.js";
import { authorizeRoles } from "../../middlewares/role.middleware.js";

const router = express.Router();

// Public (read-only)
router.get("/", pricingController.list);
router.get("/inventory/:inventoryId", pricingController.getByInventory);

// Admin
router.post(
  "/",
  authenticate,
  authorizeRoles("SYSTEM_ADMIN"),
  pricingController.create
);

router.put(
  "/:id",
  authenticate,
  authorizeRoles("SYSTEM_ADMIN"),
  pricingController.update
);

export default router;
