import { NextFunction, Request, Response } from "express";
import { ApiError } from "../../utils/api-error";
import {
  assignEmployeeService,
  getEmployeesService,
  unassignEmployeeService,
} from "./assignment.service";
import { getEmployeesQuerySchema } from "./assignment.validation";

export const getEmployeesController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const parsedQuery = getEmployeesQuerySchema.safeParse(req.query);

    if (!parsedQuery.success) {
      throw new ApiError("Invalid query parameters", 400);
    }

    const result = await getEmployeesService(parsedQuery.data);

    res.status(200).json({
      message: "Employees retrieved successfully",
      data: result.data,
      meta: result.meta,
    });
  } catch (error) {
    next(error);
  }
};

export const assignEmployeeController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await assignEmployeeService(req.body);

    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
};

export const unassignEmployeeController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await unassignEmployeeService(req.params.userId);

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};
