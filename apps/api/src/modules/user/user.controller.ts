import { NextFunction, Request, Response } from "express";
import { ApiError } from "../../utils/api-error";
import {
  createEmployeeService,
  deleteEmployeeService,
  getUserByIdService,
  getUsersService,
  updateEmployeeService,
} from "./user.service";
import { getUsersQuerySchema } from "./user.validation";

export const getUsersController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const parsedQuery = getUsersQuerySchema.safeParse(req.query);

    if (!parsedQuery.success) {
      throw new ApiError("Invalid query parameters", 400);
    }

    const result = await getUsersService(parsedQuery.data);

    res.status(200).json({
      message: "Users retrieved successfully",
      data: result.data,
      meta: result.meta,
    });
  } catch (error) {
    next(error);
  }
};

export const getUserByIdController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await getUserByIdService(req.params.id);

    res.status(200).json({
      message: "User retrieved successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const createEmployeeController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await createEmployeeService(req.body);

    res.status(201).json({
      message: "Employee created successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const updateEmployeeController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await updateEmployeeService(req.params.id, req.body);

    res.status(200).json({
      message: "Employee updated successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteEmployeeController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await deleteEmployeeService(req.params.id);

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};