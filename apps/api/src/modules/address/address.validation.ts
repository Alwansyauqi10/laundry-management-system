import { z } from "zod";

const coordinate = z
  .union([z.string(), z.number()])
  .transform(String)
  .refine((value) => Number.isFinite(Number(value)));

const optionalText = (max: number) =>
  z.string().trim().max(max).optional().default("");

export const createAddressSchema = z.object({
  label: optionalText(30),
  recipient: optionalText(100),
  phone: optionalText(20),
  address: optionalText(255),
  province: optionalText(100),
  city: optionalText(100),
  district: optionalText(100),
  postalCode: optionalText(10),
  latitude: coordinate,
  longitude: coordinate,
  isPrimary: z.boolean().optional().default(false),
});

export const updateAddressSchema = createAddressSchema;

export type CreateAddressSchema = z.infer<typeof createAddressSchema>;
export type UpdateAddressSchema = z.infer<typeof updateAddressSchema>;
