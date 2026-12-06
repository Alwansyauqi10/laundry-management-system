import express from "express";
import { authenticate } from "../auth/auth.middleware";
import { validate } from "../auth/auth.validation.middleware";
import { createAddressSchema, updateAddressSchema } from "./address.validation";
import {
  createAddressController,
  getAddressesController,
  deleteAddressController,
  updateAddressController,
} from "./address.controller";

const addressRoutes = express.Router();

addressRoutes.use(authenticate);

addressRoutes.post("/", validate(createAddressSchema), createAddressController);

addressRoutes.get("/", getAddressesController);
addressRoutes.delete("/:id", deleteAddressController);

addressRoutes.patch(
  "/:id",
  validate(updateAddressSchema),
  updateAddressController,
);

export { addressRoutes };
