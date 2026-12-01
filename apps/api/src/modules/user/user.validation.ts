import { z } from "zod";

export const getUsersQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  take: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().trim().default(""),
  role: z
    .enum(["CUSTOMER", "SUPER_ADMIN", "OUTLET_ADMIN", "WORKER", "DRIVER"])
    .optional(),
  sortBy: z.enum(["name", "email", "role", "createdAt"]).default("createdAt"),
  sortOrder: z.enum(["asc", "desc"]).default("desc"),
});

export const createEmployeeSchema = z.object({
  name: z.string().trim().min(3).max(100),
  email: z.email().toLowerCase(),
  phone: z.string().trim().min(8).max(15).optional(),
  password: z.string().min(8).max(72),
  role: z.enum(["OUTLET_ADMIN", "WORKER", "DRIVER"]),
});

export const updateEmployeeSchema = z.object({
  name: z.string().trim().min(3).max(100).optional(),
  email: z.email().toLowerCase().optional(),
  phone: z.string().trim().min(8).max(15).optional(),
  password: z.string().min(8).max(72).optional(),
  role: z.enum(["OUTLET_ADMIN", "WORKER", "DRIVER"]).optional(),
});

export type GetUsersQuerySchema = z.infer<typeof getUsersQuerySchema>;
export type CreateEmployeeSchema = z.infer<typeof createEmployeeSchema>;
export type UpdateEmployeeSchema = z.infer<typeof updateEmployeeSchema>;