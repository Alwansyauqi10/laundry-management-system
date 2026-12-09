import { Request, Response } from "express";
import {
  registerService,
  verifyEmailService,
  loginService,
  getCurrentUserService,
  updateProfileService,
  uploadProfilePictureService,
  changePasswordService,
  googleLoginService,
} from "./auth.services";
import type {
  VerifyEmailSchema,
  LoginSchema,
  UpdateProfileSchema,
  ChangePasswordSchema,
  GoogleSchema,
  VerifyChangeEmailSchema,
  ChangeEmailSchema,
} from "./auth.validation";
import jwt from "jsonwebtoken";
import { forgotPasswordService, resetPasswordService } from "./auth.services";
import type {
  ForgotPasswordSchema,
  ResetPasswordSchema,
} from "./auth.validation";
import {
  requestChangeEmailService,
  verifyChangeEmailService,
} from "./services/change-email.service";

export const registerController = async (req: Request, res: Response) => {
  const result = await registerService(req.body);
  res.status(200).send({
    message: result.message,
    user: result.user,
  });
};

export const verifyEmailController = async (req: Request, res: Response) => {
  try {
    const result = await verifyEmailService(req.body as VerifyEmailSchema);
    res.status(200).send(result);
  } catch (error) {
    res.status(400).send({
      message: error instanceof Error ? error.message : "Verification failed",
    });
  }
};

export const loginController = async (req: Request, res: Response) => {
  try {
    const result = await loginService(req.body as LoginSchema);
    const secret = process.env.JWT_SECRET;
    if (!secret) throw new Error("JWT_SECRET is not configured");

    const token = jwt.sign({}, secret, {
      subject: result.user.id,
      expiresIn: "7d",
    });

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
      path: "/",
    });

    res.status(200).send(result);
  } catch (error) {
    res.status(401).send({
      message: error instanceof Error ? error.message : "Login failed",
    });
  }
};

export const getMeController = async (_req: Request, res: Response) => {
  try {
    const user = await getCurrentUserService(res.locals.userId);
    res.status(200).json({ user });
  } catch (error) {
    res.status(401).json({
      message: error instanceof Error ? error.message : "Unable to get user",
    });
  }
};

export const logoutController = (_req: Request, res: Response) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  });
  res.status(200).json({ message: "Logged out successfully" });
};

export const updateProfileController = async (req: Request, res: Response) => {
  try {
    const result = await updateProfileService(
      res.locals.userId,
      req.body as UpdateProfileSchema,
    );
    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({
      message: error instanceof Error ? error.message : "Profile update failed",
    });
  }
};

export const forgotPasswordController = async (req: Request, res: Response) => {
  try {
    const result = await forgotPasswordService(
      req.body as ForgotPasswordSchema,
    );
    res.status(200).json(result);
  } catch (error) {
    console.error("FORGOT PASSWORD ERROR:", error);

    return res.status(500).json({
      message: "Unable to process password reset request",
    });
  }
};

export const resetPasswordController = async (req: Request, res: Response) => {
  try {
    const result = await resetPasswordService(req.body as ResetPasswordSchema);
    res.status(200).json(result);
  } catch (error) {
    console.error("Forgot password error:", error);

    return res.status(500).json({
      message: "Unable to process password reset request",
    });
  }
};

export const uploadProfilePictureController = async (
  req: Request,
  res: Response,
) => {
  try {
    if (!req.file) {
      res.status(400).json({ message: "Please select an image" });
      return;
    }
    const result = await uploadProfilePictureService(
      res.locals.userId,
      req.file,
    );
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({
      message: error instanceof Error ? error.message : "Image upload failed",
    });
  }
};

export const changePasswordController = async (req: Request, res: Response) => {
  try {
    const result = await changePasswordService(
      res.locals.userId,
      req.body as ChangePasswordSchema,
    );
    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({
      message:
        error instanceof Error ? error.message : "Password change failed",
    });
  }
};

export const googleController = async (req: Request, res: Response) => {
  try {
    const result = await googleLoginService(req.body as GoogleSchema);
    const secret = process.env.JWT_SECRET;

    if (!secret) {
      throw new Error("JWT_SECRET is not configured");
    }

    const token = jwt.sign({}, secret, {
      subject: result.user.id,
      expiresIn: "7d",
    });

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
      path: "/",
    });

    res.status(200).json(result);
  } catch (error) {
    res.status(401).json({
      message: error instanceof Error ? error.message : "Google login failed",
    });
  }
};

export const requestChangeEmailController = async (
  req: Request,
  res: Response,
) => {
  try {
    const result = await requestChangeEmailService(
      res.locals.userId,
      req.body as ChangeEmailSchema,
    );
    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({
      message: error instanceof Error ? error.message : "Email change failed",
    });
  }
};

export const verifyChangeEmailController = async (
  req: Request,
  res: Response,
) => {
  try {
    const result = await verifyChangeEmailService(
      res.locals.userId,
      req.body as VerifyChangeEmailSchema,
    );
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });
    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({
      message:
        error instanceof Error ? error.message : "Email verification failed",
    });
  }
};
