import { NextFunction, Request, Response } from "express";
import { ApiError } from "./api-error";

export const globalError = (
  err: ApiError,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  let status = 500;
  let message = "Something went wrong";

  if (err.status) {
    status = err.status;
    message = err.message;
  } else {
    console.error(err);
  }

  res.status(status).json({ message: message });
};

export const notFoundError = (_req: Request, res: Response) => {
  res.status(404).json({ message: "Route not found" });
};