import express from "express";
import * as stationController from "./station.controller.js";
import { authenticate } from "../../middlewares/auth.middleware.js";
import { authorizeRoles } from "../../middlewares/role.middleware.js";

const router = express.Router();

// Public
router.get("/", stationController.list);
router.get("/:id", stationController.getOne);

// Admin
router.post(
  "/",
  authenticate,
  authorizeRoles("SYSTEM_ADMIN"),
  stationController.create
);

router.put(
  "/:id",
  authenticate,
  authorizeRoles("SYSTEM_ADMIN"),
  stationController.update
);

export default router;
