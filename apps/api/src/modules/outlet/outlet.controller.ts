import { NextFunction, Request, Response } from "express";
import { ApiError } from "../../utils/api-error";
import {
  createOutletService,
  deleteOutletService,
  getOutletByIdService,
  getOutletsService,
  updateOutletService,
} from "./outlet.service";
import { getOutletsQuerySchema } from "./outlet.validation";

export const getOutletsController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const parsedQuery = getOutletsQuerySchema.safeParse(req.query);

    if (!parsedQuery.success) {
      throw new ApiError("Invalid query parameters", 400);
    }

    const result = await getOutletsService(parsedQuery.data);

    res.status(200).json({
      message: "Outlets retrieved successfully",
      data: result.data,
      meta: result.meta,
    });
  } catch (error) {
    next(error);
  }
};

export const getOutletByIdController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await getOutletByIdService(req.params.id);

    res.status(200).json({
      message: "Outlet retrieved successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const createOutletController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await createOutletService(req.body);

    res.status(201).json({
      message: "Outlet created successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const updateOutletController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await updateOutletService(req.params.id, req.body);

    res.status(200).json({
      message: "Outlet updated successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteOutletController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await deleteOutletService(req.params.id);

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};
