import { Router } from "express";
import { authenticate, authorize } from "../../middlewares/auth";
import { getAdminOrdersController } from "./admin-order.controller";

const router = Router();

router.use(authenticate);
router.use(authorize(["SUPER_ADMIN", "OUTLET_ADMIN"]));

router.get("/", getAdminOrdersController);

export default router;
