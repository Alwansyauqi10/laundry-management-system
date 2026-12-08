import { z } from "zod";

export const outletSchema = z.object({
  code: z
    .string()
    .trim()
    .min(3, { message: "Code must be at least 3 characters" })
    .max(10, { message: "Code must be at most 10 characters" }),
  name: z
    .string()
    .trim()
    .min(3, { message: "Name must be at least 3 characters" })
    .max(100, { message: "Name must be at most 100 characters" }),
  address: z
    .string()
    .trim()
    .min(5, { message: "Address must be at least 5 characters" })
    .max(255, { message: "Address must be at most 255 characters" }),
  phone: z
    .string()
    .trim()
    .max(15, { message: "Phone must be at most 15 characters" })
    .refine(
      function (value) {
        return value === "" || value.length >= 8;
      },
      { message: "Phone must be at least 8 characters" },
    ),
  pricePerKg: z
    .number({ message: "Please enter the price per kg" })
    .int({ message: "Price per kg must be a whole number" })
    .positive({ message: "Price per kg must be more than 0" }),
  serviceRadiusKm: z
    .number({ message: "Please enter the service radius" })
    .positive({ message: "Service radius must be more than 0" })
    .max(100, { message: "Service radius must be at most 100 km" }),
});

export type OutletSchema = z.infer<typeof outletSchema>;
