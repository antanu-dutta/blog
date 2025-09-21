import { z } from "zod";

export const registerSchema = z.object({
  name: z
    .string()
    .min(3, { message: "Name should be at least 3 character" })
    .max(20, { message: "Name can't be greater than 20 character" }),
  email: z
    .string()
    .email({ message: "Invalid email address" })
    .transform((val) => val.toLowerCase().trim()),
  password: z
    .string()
    .min(8, { message: "Password must be at least 8 characters long" })
    .max(128, { message: "Password must be at most 128 characters long" })
    .regex(/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\da-zA-Z])/, {
      message:
        "Password must contain uppercase, lowercase, number and special character",
    }),
});
