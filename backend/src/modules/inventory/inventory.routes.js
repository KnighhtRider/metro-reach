import express from "express";
import * as inventoryController from "./inventory.controller.js";
import { authenticate } from "../../middlewares/auth.middleware.js";
import { authorizeRoles } from "../../middlewares/role.middleware.js";

const router = express.Router();

// Public
router.get("/", inventoryController.list);
router.get("/:id", inventoryController.getOne);

// Admin
router.post(
  "/",
  authenticate,
  authorizeRoles("SYSTEM_ADMIN"),
  inventoryController.create
);

router.put(
  "/:id",
  authenticate,
  authorizeRoles("SYSTEM_ADMIN"),
  inventoryController.update
);

export default router;
