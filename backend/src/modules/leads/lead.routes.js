import express from "express";
import * as leadController from "./lead.controller.js";
import { authenticate } from "../../middlewares/auth.middleware.js";
import { authorizeRoles } from "../../middlewares/role.middleware.js";

const router = express.Router();

// Public (Advertiser)
router.post("/", leadController.create);

// Admin / Sales
router.get(
  "/",
  authenticate,
  authorizeRoles("SYSTEM_ADMIN", "SALES_ADMIN"),
  leadController.list
);

router.get(
  "/:id",
  authenticate,
  authorizeRoles("SYSTEM_ADMIN", "SALES_ADMIN"),
  leadController.getOne
);

router.put(
  "/:id",
  authenticate,
  authorizeRoles("SYSTEM_ADMIN", "SALES_ADMIN"),
  leadController.update
);

export default router;
