import express from "express";
import { authenticate } from "../auth/auth.middleware";
import { validate } from "../auth/auth.validation.middleware";
import { createAddressSchema } from "./address.validation";
import {
  createAddressController,
  getAddressesController,
  deleteAddressController,
} from "./address.controller";

const addressRoutes = express.Router();

addressRoutes.use(authenticate);

addressRoutes.post("/", validate(createAddressSchema), createAddressController);

addressRoutes.get("/", getAddressesController);
addressRoutes.delete("/:id", deleteAddressController);

export { addressRoutes };
