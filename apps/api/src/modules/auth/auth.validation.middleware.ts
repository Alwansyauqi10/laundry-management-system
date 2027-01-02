import { RequestHandler } from "express";
import { z } from "zod";

type ValidationSource = "body" | "query";

export function validate(
  schema: z.ZodType,
  source: ValidationSource = "body",
): RequestHandler {
  return (req, res, next) => {
    const input = source === "query" ? req.query : req.body;
    const result = schema.safeParse(input);

    if (!result.success) {
      res.status(400).json({
        message: "Validation failed",
        errors: result.error.issues,
      });
      return;
    }

    if (source === "query") {
      res.locals.validatedQuery = result.data;
    } else {
      req.body = result.data;
    }

    next();
  };
}
