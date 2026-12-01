import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { Role } from "../generated/prisma/client";
import { ApiError } from "../utils/api-error";
import { prisma } from "../lib/prisma";

export interface AuthUser {
  id: string;
  role: Role;
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthUser;
    }
  }
}

const getUserIdFromToken = (token: string) => {
  const secret = process.env.JWT_SECRET as string;

  let payload: string | jwt.JwtPayload;

  try {
    payload = jwt.verify(token, secret);
  } catch (error) {
    throw new ApiError("Session expired. Please log in again.", 401);
  }

  if (typeof payload === "string" || !payload.sub) {
    throw new ApiError("Invalid session", 401);
  }

  return payload.sub;
};

export const authenticate = async (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      throw new ApiError("Please log in first", 401);
    }

    const userId = getUserIdFromToken(token);

    const user = await prisma.user.findFirst({
      where: {
        id: userId,
        deletedAt: null,
      },
      select: {
        id: true,
        role: true,
      },
    });

    if (!user) {
      throw new ApiError("User account is unavailable", 401);
    }

    req.user = {
      id: user.id,
      role: user.role,
    };

    next();
  } catch (error) {
    next(error);
  }
};

export const authorize = (roles: Role[]) => {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(new ApiError("Please log in first", 401));
    }

    if (!roles.includes(req.user.role)) {
      return next(new ApiError("Forbidden", 403));
    }

    next();
  };
};
