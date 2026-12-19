import { NextFunction, Request, Response } from "express";
import { ApiError } from "../../utils/api-error";
import {
  createLaundryItemService,
  deleteLaundryItemService,
  getLaundryItemByIdService,
  getLaundryItemsService,
  updateLaundryItemService,
} from "./laundry-item.service";
import { getLaundryItemsQuerySchema } from "./laundry-item.validation";

export const getLaundryItemsController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const parsedQuery = getLaundryItemsQuerySchema.safeParse(req.query);

    if (!parsedQuery.success) {
      throw new ApiError("Invalid query parameters", 400);
    }

    const result = await getLaundryItemsService(parsedQuery.data);

    res.status(200).json({
      message: "Laundry items retrieved successfully",
      data: result.data,
      meta: result.meta,
    });
  } catch (error) {
    next(error);
  }
};

export const getLaundryItemByIdController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await getLaundryItemByIdService(req.params.id);

    res.status(200).json({
      message: "Laundry item retrieved successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const createLaundryItemController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await createLaundryItemService(req.body);

    res.status(201).json({
      message: "Laundry item created successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const updateLaundryItemController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await updateLaundryItemService(req.params.id, req.body);

    res.status(200).json({
      message: "Laundry item updated successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteLaundryItemController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await deleteLaundryItemService(req.params.id);

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};
