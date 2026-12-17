import { z } from "zod";

export const laundryItemSchema = z.object({
  code: z
    .string()
    .trim()
    .min(2, { message: "Code must be at least 2 characters" })
    .max(20, { message: "Code must be at most 20 characters" }),
  name: z
    .string()
    .trim()
    .min(2, { message: "Name must be at least 2 characters" })
    .max(100, { message: "Name must be at most 100 characters" }),
});

export type LaundryItemSchema = z.infer<typeof laundryItemSchema>;
