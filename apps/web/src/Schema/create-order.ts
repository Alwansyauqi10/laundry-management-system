import { z } from "zod";

export const createOrderSchema = z.object({
  orderId: z.string().min(1, { message: "Please choose a pickup request" }),
  totalWeight: z
    .number({ message: "Please enter the total weight" })
    .positive({ message: "Total weight must be more than 0" })
    .max(1000, { message: "Total weight must be at most 1000 kg" }),
});

export type CreateOrderSchema = z.infer<typeof createOrderSchema>;
