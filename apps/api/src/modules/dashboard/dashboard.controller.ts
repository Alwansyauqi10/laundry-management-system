import { NextFunction, Request, Response } from "express";
import { ApiError } from "../../utils/api-error";
import {
  getDriverDashboardService,
  getWorkerDashboardService,
} from "./dashboard.service";

// ==========================================
// WORKER DASHBOARD
// ==========================================

export const getWorkerDashboardController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    if (!req.user) {
      throw new ApiError("Please log in first", 401);
    }

    const result = await getWorkerDashboardService(req.user.id);

    res.status(200).json({
      message: "Worker dashboard retrieved successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// DRIVER DASHBOARD
// ==========================================

export const getDriverDashboardController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    if (!req.user) {
      throw new ApiError("Please log in first", 401);
    }

    const result = await getDriverDashboardService(req.user.id);

    res.status(200).json({
      message: "Driver dashboard retrieved successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};