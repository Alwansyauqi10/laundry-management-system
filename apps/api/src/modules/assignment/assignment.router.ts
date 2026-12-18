import { Router } from "express";
import { authenticate, authorize } from "../../middlewares/auth";
import { validate } from "../../middlewares/validate";
import {
  assignEmployeeController,
  getEmployeesController,
  unassignEmployeeController,
} from "./assignment.controller";
import { assignEmployeeSchema } from "./assignment.validation";

const router = Router();

router.use(authenticate);
router.use(authorize(["SUPER_ADMIN"]));

router.get("/", getEmployeesController);
router.post("/", validate(assignEmployeeSchema), assignEmployeeController);
router.delete("/:userId", unassignEmployeeController);

export default router;
