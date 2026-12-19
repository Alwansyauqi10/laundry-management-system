import { Router } from "express";
import { authenticate, authorize } from "../../middlewares/auth";
import { validate } from "../../middlewares/validate";
import {
  createLaundryItemController,
  deleteLaundryItemController,
  getLaundryItemByIdController,
  getLaundryItemsController,
  updateLaundryItemController,
} from "./laundry-item.controller";
import {
  createLaundryItemSchema,
  updateLaundryItemSchema,
} from "./laundry-item.validation";

const router = Router();

router.use(authenticate);
router.use(authorize(["SUPER_ADMIN"]));

router.get("/", getLaundryItemsController);
router.get("/:id", getLaundryItemByIdController);
router.post(
  "/",
  validate(createLaundryItemSchema),
  createLaundryItemController,
);
router.patch(
  "/:id",
  validate(updateLaundryItemSchema),
  updateLaundryItemController,
);
router.delete("/:id", deleteLaundryItemController);

export default router;
