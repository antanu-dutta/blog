import { z } from "zod";

// Blog validation schema
export const blogValidation = z.object({
  title: z
    .string()
    .min(3, "Title must be at least 3 characters")
    .max(100, "Title too long"),

  description: z.string().min(10, "Description must be at least 10 characters"),

  category: z.string().min(3, "Category is required"),

  //   tags: z.array(z.string()).optional(),

  image: z.string().url("Must be a valid URL").optional(),

  views: z.number().min(0).default(0),

  likes: z.number().min(0).default(0),

  comments: z
    .array(
      z.object({
        user: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid user ObjectId"),
        text: z.string().min(1, "Comment cannot be empty"),
        date: z.date().default(() => new Date()),
      })
    )
    .optional(),

  status: z.enum(["Published", "Draft"]).default("Draft"),

  author: z
    .string()
    .regex(/^[0-9a-fA-F]{24}$/, "Invalid author ObjectId")
    .optional(),
});
