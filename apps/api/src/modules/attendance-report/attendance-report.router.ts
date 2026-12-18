import { Router } from "express";

import { Role } from "../../generated/prisma/client";

import {
  authenticate,
  authorize,
} from "../../middlewares/auth";

import {
  exportAttendanceReportController,
  getAttendanceReportController,
} from "./attendance-report.controller";

const router = Router();

router.use(authenticate);

router.use(authorize([Role.SUPER_ADMIN]));
router.get("/export", exportAttendanceReportController);
router.get("/", getAttendanceReportController);

export default router;