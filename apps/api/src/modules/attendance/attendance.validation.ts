import { z } from "zod";

export const getAttendanceQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),

  take: z.coerce.number().int().min(1).max(100).default(10),

  search: z.string().trim().optional(),

  month: z
    .string()
    .regex(/^\d{4}-(0[1-9]|1[0-2])$/, "Invalid month format")
    .optional(),

  status: z
    .enum(["ALL", "COMPLETED", "INCOMPLETE"])
    .default("ALL"),
});

export type GetAttendanceQuerySchema = z.infer<
  typeof getAttendanceQuerySchema
>;