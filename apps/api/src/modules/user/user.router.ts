import { Router } from "express";
import { authenticate, authorize } from "../../middlewares/auth";
import { validate } from "../../middlewares/validate";
import {
  createEmployeeController,
  deleteEmployeeController,
  getUserByIdController,
  getUsersController,
  updateEmployeeController,
} from "./user.controller";
import { createEmployeeSchema, updateEmployeeSchema } from "./user.validation";

const router = Router();

router.use(authenticate);
router.use(authorize(["SUPER_ADMIN"]));

router.get("/", getUsersController);
router.get("/:id", getUserByIdController);
router.post("/", validate(createEmployeeSchema), createEmployeeController);
router.patch("/:id", validate(updateEmployeeSchema), updateEmployeeController);
router.delete("/:id", deleteEmployeeController);

export default router;