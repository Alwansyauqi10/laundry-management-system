import { z } from "zod";

const dateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format")
  .refine((value) => {
    const [year, month, day] = value.split("-").map(Number);
    const date = new Date(Date.UTC(year, month - 1, day));

    return (
      date.getUTCFullYear() === year &&
      date.getUTCMonth() === month - 1 &&
      date.getUTCDate() === day
    );
  }, "Invalid date");

export const getAttendanceReportQuerySchema = z.object({
  date: dateSchema.optional(),

  outletId: z.string().trim().min(1).optional(),

  role: z.enum(["ALL", "WORKER", "DRIVER"]).default("ALL"),

  status: z
    .enum([
      "ALL",
      "COMPLETED",
      "INCOMPLETE",
      "NOT_CHECKED_IN",
    ])
    .default("ALL"),

  search: z.string().trim().max(100).optional(),

  page: z.coerce.number().int().min(1).default(1),

  take: z.coerce.number().int().min(1).max(100).default(10),
});

export type GetAttendanceReportQuery = z.infer<
  typeof getAttendanceReportQuerySchema
>;