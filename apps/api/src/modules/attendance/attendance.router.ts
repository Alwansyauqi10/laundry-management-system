import { Router } from "express";
import { Role } from "../../generated/prisma/client";
import { authenticate, authorize } from "../../middlewares/auth";
import {
  clockInController,
  clockOutController,
  getMyAttendanceController,
} from "./attendance.controller";

const router = Router();

router.use(authenticate);
router.use(authorize([Role.WORKER, Role.DRIVER]));

router.post("/clock-in", clockInController);
router.patch("/clock-out", clockOutController);
router.get("/me", getMyAttendanceController);

export default router;