import { z } from "zod";

export const getEmployeesQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  take: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().trim().default(""),
  role: z.enum(["OUTLET_ADMIN", "WORKER", "DRIVER"]).optional(),
  outletId: z.string().trim().optional(),
});

export const assignEmployeeSchema = z.object({
  userId: z.string().trim().min(1),
  outletId: z.string().trim().min(1),
});

export type GetEmployeesQuerySchema = z.infer<typeof getEmployeesQuerySchema>;
export type AssignEmployeeSchema = z.infer<typeof assignEmployeeSchema>;
