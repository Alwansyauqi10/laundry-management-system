import express from "express";
import {
  registerController,
  verifyEmailController,
  loginController,
  getMeController,
  logoutController,
  updateProfileController,
  forgotPasswordController,
  resetPasswordController,
  uploadProfilePictureController,
} from "./auth.controller";
import { validate } from "./auth.validation.middleware";
import {
  registerSchema,
  verifyEmailSchema,
  loginSchema,
  updateProfileSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
} from "./auth.validation";
import { authenticate } from "./auth.middleware";
import { handleAvatarUpload } from "../../../middleware/upload.middleware";

const authRoutes = express.Router();

authRoutes.post("/register", validate(registerSchema), registerController);

authRoutes.post(
  "/verify-email",
  validate(verifyEmailSchema),
  verifyEmailController,
);

authRoutes.post("/login", validate(loginSchema), loginController);

authRoutes.get("/me", authenticate, getMeController);
authRoutes.post("/logout", logoutController);

authRoutes.patch(
  "/profile",
  authenticate,
  validate(updateProfileSchema),
  updateProfileController,
);

authRoutes.post(
  "/forgot-password",
  validate(forgotPasswordSchema),
  forgotPasswordController,
);

authRoutes.post(
  "/reset-password",
  validate(resetPasswordSchema),
  resetPasswordController,
);

authRoutes.post(
  "/profile/avatar",
  authenticate,
  handleAvatarUpload,
  uploadProfilePictureController,
);

export { authRoutes };
