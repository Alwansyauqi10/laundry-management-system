import { Router } from "express";
import { Role } from "../../generated/prisma/client";
import { authenticate, authorize } from "../../middlewares/auth";
import {
  getDriverDashboardController,
  getWorkerDashboardController,
} from "./dashboard.controller";

const router = Router();

// Semua endpoint Dashboard membutuhkan autentikasi.
router.use(authenticate);

// Worker Dashboard
router.get(
  "/worker",
  authorize([Role.WORKER]),
  getWorkerDashboardController,
);

// Driver Dashboard
router.get(
  "/driver",
  authorize([Role.DRIVER]),
  getDriverDashboardController,
);

export default router;