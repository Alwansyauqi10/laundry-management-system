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
router.use(authorize(["SUPER_ADMIN"]));

router.get("/", getOutletsController);
router.get("/:id", getOutletByIdController);
router.post("/", validate(createOutletSchema), createOutletController);
router.patch("/:id", validate(updateOutletSchema), updateOutletController);
router.delete("/:id", deleteOutletController);

export default router;