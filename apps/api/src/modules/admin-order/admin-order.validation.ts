import { z } from "zod";

export const getAdminOrdersQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  take: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().trim().default(""),
  outletId: z.string().trim().optional(),
  status: z
    .enum([
      "WAITING_FOR_PICKUP",
      "ON_THE_WAY_TO_OUTLET",
      "ARRIVED_AT_OUTLET",
      "WASHING",
      "IRONING",
      "PACKING",
      "WAITING_FOR_PAYMENT",
      "READY_FOR_DELIVERY",
      "ON_DELIVERY",
      "RECEIVED_BY_CUSTOMER",
    ])
    .optional(),
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .optional(),
});

export type GetAdminOrdersQuerySchema = z.infer<
  typeof getAdminOrdersQuerySchema
>;
