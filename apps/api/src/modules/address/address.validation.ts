import { z } from "zod";

const coordinate = z
  .union([z.string(), z.number()])
  .transform(String)
  .refine((value) => Number.isFinite(Number(value)));

const requiredText = (max: number, field: string) =>
  z
    .string()
    .trim()
    .min(1, { message: `${field} is required` })
    .max(max, { message: `${field} must not exceed ${max} characters` });

export const createAddressSchema = z.object({
  label: requiredText(30, "Address label"),
  recipient: requiredText(100, "Recipient name"),
  phone: requiredText(20, "Phone number"),
  address: requiredText(255, "Street address"),
  province: requiredText(100, "Province"),
  city: requiredText(100, "City"),
  district: requiredText(100, "District"),
  postalCode: requiredText(10, "Postal code"),
  latitude: coordinate,
  longitude: coordinate,
  isPrimary: z.boolean().optional().default(false),
});

export const updateAddressSchema = createAddressSchema;

export type CreateAddressSchema = z.infer<typeof createAddressSchema>;
export type UpdateAddressSchema = z.infer<typeof updateAddressSchema>;
