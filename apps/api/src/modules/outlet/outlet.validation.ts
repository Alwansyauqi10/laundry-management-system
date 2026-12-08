import { z } from "zod";

export const getOutletsQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  take: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().trim().default(""),
  sortBy: z.enum(["name", "code", "createdAt"]).default("createdAt"),
  sortOrder: z.enum(["asc", "desc"]).default("desc"),
});

export const createOutletSchema = z.object({
  code: z.string().trim().toUpperCase().min(3).max(10),
  name: z.string().trim().min(3).max(100),
  address: z.string().trim().min(5).max(255),
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  serviceRadiusKm: z.number().positive().max(100),
  pricePerKg: z.number().int().positive(),
  phone: z.string().trim().min(8).max(15).optional(),
});

export const updateOutletSchema = z.object({
  code: z.string().trim().toUpperCase().min(3).max(10).optional(),
  name: z.string().trim().min(3).max(100).optional(),
  address: z.string().trim().min(5).max(255).optional(),
  latitude: z.number().min(-90).max(90).optional(),
  longitude: z.number().min(-180).max(180).optional(),
  serviceRadiusKm: z.number().positive().max(100).optional(),
  pricePerKg: z.number().int().positive().optional(),
  phone: z.string().trim().min(8).max(15).optional(),
});

export type GetOutletsQuerySchema = z.infer<typeof getOutletsQuerySchema>;
export type CreateOutletSchema = z.infer<typeof createOutletSchema>;
export type UpdateOutletSchema = z.infer<typeof updateOutletSchema>;
