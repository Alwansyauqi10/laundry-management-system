import { NextFunction, Request, Response } from "express";
import { ZodError, ZodType } from "zod";
import { ApiError } from "../utils/api-error";

export const validate = (schema: ZodType) => {
  return (req: Request, _res: Response, next: NextFunction) => {
    try {
      req.body = schema.parse(req.body);
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const messages: string[] = [];

        for (const issue of error.issues) {
          const fieldName = issue.path.join(".");
          messages.push(fieldName + ": " + issue.message);
        }

        return next(new ApiError(messages.join(", "), 400));
      }

      next(error);
    }
  };
};