import { z } from "zod";

export const profileSchema = z.object({
  name: z.string().trim().min(3, "Name must be at least 3 characters"),
  phone: z.string().trim().max(20, "Phone number is too long"),
});

export type ProfileSchema = z.infer<typeof profileSchema>;
