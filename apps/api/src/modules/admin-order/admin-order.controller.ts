import { NextFunction, Request, Response } from "express";
import { ApiError } from "../../utils/api-error";
import { getAdminOrdersService } from "./admin-order.service";
import { getAdminOrdersQuerySchema } from "./admin-order.validation";

export const getAdminOrdersController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    if (!req.user) {
      throw new ApiError("Please log in first", 401);
    }

    const parsedQuery = getAdminOrdersQuerySchema.safeParse(req.query);

    if (!parsedQuery.success) {
      throw new ApiError("Invalid query parameters", 400);
    }

    const result = await getAdminOrdersService(parsedQuery.data, req.user);

    res.status(200).json({
      message: "Orders retrieved successfully",
      data: result.data,
      meta: result.meta,
    });
  } catch (error) {
    next(error);
  }
};
