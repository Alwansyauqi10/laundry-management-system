import { Request, Response } from "express";
import type { CreateAddressSchema } from "./address.validation";
import {
  createAddressService,
  deleteAddressService,
  getAddressesService,
} from "./address.services";

export const createAddressController = async (req: Request, res: Response) => {
  try {
    const address = await createAddressService(
      res.locals.userId,
      req.body as CreateAddressSchema,
    );
    res.status(201).json({ address });
  } catch (error) {
    res.status(400).json({
      message:
        error instanceof Error ? error.message : "Unable to save address",
    });
  }
};

export const getAddressesController = async (_req: Request, res: Response) => {
  const addresses = await getAddressesService(res.locals.userId);
  res.status(200).json({ addresses });
};

export const deleteAddressController = async (req: Request, res: Response) => {
  try {
    const result = await deleteAddressService(res.locals.userId, req.params.id);
    res.status(200).json(result);
  } catch (error) {
    res.status(404).json({
      message:
        error instanceof Error ? error.message : "Unable to delete address",
    });
  }
};
