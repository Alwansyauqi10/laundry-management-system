import express from "express";
import { authenticate } from "../auth/auth.middleware";
import { validate } from "../auth/auth.validation.middleware";
import { createOrderSchema, getOrdersQuerySchema } from "./order.validation";
import {
  createOrderController,
  getOrdersController,
  getOrderByIdController,
} from "./order.controller";

const orderRouter = express.Router();

orderRouter.use(authenticate);

orderRouter.post("/", validate(createOrderSchema), createOrderController);

orderRouter.get(
  "/",
  validate(getOrdersQuerySchema, "query"),
  getOrdersController,
);

orderRouter.get("/:id", getOrderByIdController);

export default orderRouter;
