import { NextFunction, Request, Response } from "express";
import { ApiError } from "../../utils/api-error";
import {
  clockInService,
  clockOutService,
  getMyAttendanceService,
} from "./attendance.service";
import { getAttendanceQuerySchema } from "./attendance.validation";

export const clockInController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    if (!req.user) {
      throw new ApiError("Please log in first", 401);
    }

    const result = await clockInService(req.user.id);

    res.status(201).json({
      message: "Clock-in successful",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const clockOutController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    if (!req.user) {
      throw new ApiError("Please log in first", 401);
    }

    const result = await clockOutService(req.user.id);

    res.status(200).json({
      message: "Clock-out successful",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const getMyAttendanceController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    if (!req.user) {
      throw new ApiError("Please log in first", 401);
    }

    const parsedQuery = getAttendanceQuerySchema.safeParse(req.query);

    if (!parsedQuery.success) {
      throw new ApiError("Invalid query parameters", 400);
    }

    const result = await getMyAttendanceService(
      req.user.id,
      parsedQuery.data,
    );

    res.status(200).json({
      message: "Attendance history retrieved successfully",
      data: result.data,
      meta: result.meta,
    });
  } catch (error) {
    next(error);
  }
};