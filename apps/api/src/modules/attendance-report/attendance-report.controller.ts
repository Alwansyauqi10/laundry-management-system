import {
  NextFunction,
  Request,
  Response,
} from "express";

import { ApiError } from "../../utils/api-error";

import {
  getAttendanceReportService,
  exportAttendanceReportService,
} from "./attendance-report.service";

import {
  getAttendanceReportQuerySchema,
} from "./attendance-report.validation";

export const getAttendanceReportController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    if (!req.user) {
      throw new ApiError("Please log in first", 401);
    }

    const parsedQuery =
      getAttendanceReportQuerySchema.safeParse(req.query);

    if (!parsedQuery.success) {
      throw new ApiError(
        "Invalid attendance report query parameters",
        400,
      );
    }

    const result = await getAttendanceReportService(
      parsedQuery.data,
    );

    res.status(200).json({
      message: "Attendance report retrieved successfully",
      date: result.date,
      summary: result.summary,
      data: result.data,
      meta: result.meta,
    });
  } catch (error) {
    next(error);
  }
};

export const exportAttendanceReportController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    if (!req.user) {
      throw new ApiError("Please log in first", 401);
    }

    const parsedQuery =
      getAttendanceReportQuerySchema.safeParse(req.query);

    if (!parsedQuery.success) {
      throw new ApiError(
        "Invalid attendance report query parameters",
        400,
      );
    }

    const result = await exportAttendanceReportService(
      parsedQuery.data,
    );

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    );

    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${result.filename}"`,
    );

    res.setHeader(
      "Content-Length",
      result.buffer.length,
    );

    res.status(200).send(result.buffer);
  } catch (error) {
    next(error);
  }
};