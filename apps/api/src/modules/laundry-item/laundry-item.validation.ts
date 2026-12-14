import { z } from "zod";

export const getLaundryItemsQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  take: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().trim().default(""),
  sortBy: z.enum(["name", "code", "createdAt"]).default("createdAt"),
  sortOrder: z.enum(["asc", "desc"]).default("desc"),
});

export const createLaundryItemSchema = z.object({
  code: z.string().trim().toUpperCase().min(2).max(20),
  name: z.string().trim().min(2).max(100),
});

export const updateLaundryItemSchema = z.object({
  code: z.string().trim().toUpperCase().min(2).max(20).optional(),
  name: z.string().trim().min(2).max(100).optional(),
});

export type GetLaundryItemsQuerySchema = z.infer<
  typeof getLaundryItemsQuerySchema
>;
export type CreateLaundryItemSchema = z.infer<typeof createLaundryItemSchema>;
export type UpdateLaundryItemSchema = z.infer<typeof updateLaundryItemSchema>;
