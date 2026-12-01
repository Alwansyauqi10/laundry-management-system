import { z } from "zod";

const nameField = z
  .string()
  .trim()
  .min(3, { message: "Name must be at least 3 characters" })
  .max(100, { message: "Name must be at most 100 characters" });

const emailField = z.email({ message: "Please enter a valid email" });

const phoneField = z
  .string()
  .trim()
  .max(15, { message: "Phone must be at most 15 characters" })
  .refine(
    function (value) {
      return value === "" || value.length >= 8;
    },
    { message: "Phone must be at least 8 characters" },
  );

const roleField = z.enum(["OUTLET_ADMIN", "WORKER", "DRIVER"], {
  message: "Please choose a role",
});

export const createEmployeeSchema = z.object({
  name: nameField,
  email: emailField,
  phone: phoneField,
  role: roleField,
  password: z
    .string()
    .min(8, { message: "Password must be at least 8 characters" })
    .max(72, { message: "Password must be at most 72 characters" }),
});

export const updateEmployeeSchema = z.object({
  name: nameField,
  email: emailField,
  phone: phoneField,
  role: roleField,
  password: z
    .string()
    .max(72, { message: "Password must be at most 72 characters" })
    .refine(
      function (value) {
        return value === "" || value.length >= 8;
      },
      { message: "Password must be at least 8 characters" },
    ),
});

export type EmployeeSchema = z.infer<typeof createEmployeeSchema>;