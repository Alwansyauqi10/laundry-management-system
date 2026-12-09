import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().trim().min(3, {
    message: "Name must be at least 3 characters",
  }),
  email: z.string().trim().email({
    message: "Please enter a valid email",
  }),
});

export const loginSchema = z.object({
  email: z.string().trim().email({
    message: "Please enter a valid email",
  }),
  password: z.string().min(1, {
    message: "Password is required",
  }),
});

export const forgotPasswordSchema = z.object({
  email: z.string().trim().email({
    message: "Please enter a valid email",
  }),
});

export const resetPasswordSchema = z
  .object({
    token: z.string().min(1, "Reset token is required"),
    password: z.string().min(8, {
      message: "Password must be at least 8 characters",
    }),
    confirmPassword: z.string().min(1, {
      message: "Please confirm your password",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, {
      message: "Current password is required",
    }),
    newPassword: z.string().min(8, {
      message: "Password must be at least 8 characters",
    }),
    confirmPassword: z.string().min(1, {
      message: "Please confirm your password",
    }),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const changeEmailSchema = z.object({
  email: z.string().trim().email({
    message: "Please enter a valid email",
  }),
});

export const verifyChangeEmailSchema = z.object({
  code: z.string().regex(/^\d{6}$/, {
    message: "Verification code must be 6 digits",
  }),
});

export type ChangeEmailSchema = z.infer<typeof changeEmailSchema>;
export type VerifyChangeEmailSchema = z.infer<typeof verifyChangeEmailSchema>;

export const verifyEmailSchema = z.object({
  email: z.string().trim().email({
    message: "Please enter a valid email",
  }),
  code: z.string().regex(/^\d{6}$/, {
    message: "Verification code must be 6 digits",
  }),
  password: z.string().min(8, {
    message: "Password must be at least 8 characters",
  }),
});

export const updateProfileSchema = z.object({
  name: z.string().trim().min(3, "Name must be at least 3 characters"),
  phone: z.string().trim().max(20, "Phone number is too long").optional(),
});

export const googleSchema = z.object({
  accessToken: z.string().min(1, {
    message: "Google access token is required",
  }),
});

export type GoogleSchema = z.infer<typeof googleSchema>;

export type RegisterSchema = z.infer<typeof registerSchema>;
export type LoginSchema = z.infer<typeof loginSchema>;
export type ForgotPasswordSchema = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordSchema = z.infer<typeof resetPasswordSchema>;
export type VerifyEmailSchema = z.infer<typeof verifyEmailSchema>;
export type UpdateProfileSchema = z.infer<typeof updateProfileSchema>;
export type ChangePasswordSchema = z.infer<typeof changePasswordSchema>;
