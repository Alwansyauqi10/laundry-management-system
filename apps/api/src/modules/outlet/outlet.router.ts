import { Router } from "express";
import { authenticate, authorize } from "../../middlewares/auth";
import { validate } from "../../middlewares/validate";
import {
  createOutletController,
  deleteOutletController,
  getOutletByIdController,
  getOutletsController,
  updateOutletController,
} from "./outlet.controller";
import { createOutletSchema, updateOutletSchema } from "./outlet.validation";

const router = Router();

router.use(authenticate);

// Allow authenticated users to view outlets.
router.get(
  "/",
  authorize(["SUPER_ADMIN", "OUTLET_ADMIN", "CUSTOMER", "WORKER", "DRIVER"]),
  getOutletsController,
);

router.get(
  "/:id",
  authorize(["SUPER_ADMIN", "OUTLET_ADMIN", "CUSTOMER", "WORKER", "DRIVER"]),
  getOutletByIdController,
);

// Only SUPER_ADMIN can manage outlets.
router.post(
  "/",
  authorize(["SUPER_ADMIN"]),
  validate(createOutletSchema),
  createOutletController,
);

router.patch(
  "/:id",
  authorize(["SUPER_ADMIN"]),
  validate(updateOutletSchema),
  updateOutletController,
);

router.delete("/:id", authorize(["SUPER_ADMIN"]), deleteOutletController);

export default router;
