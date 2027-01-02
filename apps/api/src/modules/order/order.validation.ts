import { z } from "zod";

const requiredId = (field: string) =>
  z.string().trim().min(1, `${field} is required`);

export const createOrderSchema = z.object({
  addressId: requiredId("Address"),
  outletId: requiredId("Outlet"),
  pickupRecipientName: z
    .string()
    .trim()
    .min(1, "Recipient name is required")
    .max(100, "Recipient name must not exceed 100 characters"),
  pickupScheduleAt: z.coerce
    .date()
    .refine(
      (date) => date.getTime() > Date.now(),
      "Pickup schedule must be in the future",
    ),
  notes: z.string().trim().max(500).optional(),
});

export const getOrdersQuerySchema = z.object({
  search: z.string().trim().optional(),
  startDate: z.coerce.date().optional(),
  endDate: z.coerce.date().optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
});

export type CreateOrderSchema = z.infer<typeof createOrderSchema>;
export type GetOrdersQuerySchema = z.infer<typeof getOrdersQuerySchema>;
