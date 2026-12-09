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
  changePasswordController,
  googleController,
  requestChangeEmailController,
  verifyChangeEmailController,
} from "./auth.controller";
import { validate } from "./auth.validation.middleware";
import {
  registerSchema,
  verifyEmailSchema,
  loginSchema,
  updateProfileSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  changePasswordSchema,
  googleSchema,
  changeEmailSchema,
  verifyChangeEmailSchema,
} from "./auth.validation";
import { authenticate } from "./auth.middleware";
import { handleAvatarUpload } from "../../middlewares/upload.middleware";

const authRoutes = express.Router();

authRoutes.post("/register", validate(registerSchema), registerController);

authRoutes.post(
  "/verify-email",
  validate(verifyEmailSchema),
  verifyEmailController,
);

authRoutes.post("/login", validate(loginSchema), loginController);

authRoutes.post("/google", validate(googleSchema), googleController);

authRoutes.get("/me", authenticate, getMeController);
authRoutes.post("/logout", logoutController);

authRoutes.patch(
  "/profile",
  authenticate,
  validate(updateProfileSchema),
  updateProfileController,
);

authRoutes.patch(
  "/change-password",
  authenticate,
  validate(changePasswordSchema),
  changePasswordController,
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

authRoutes.post(
  "/change-email",
  authenticate,
  validate(changeEmailSchema),
  requestChangeEmailController,
);

authRoutes.post(
  "/verify-change-email",
  authenticate,
  validate(verifyChangeEmailSchema),
  verifyChangeEmailController,
);

export { authRoutes };
