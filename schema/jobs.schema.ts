import { z } from "zod";

export const createJobPostSchema = z.object({
  title: z
    .string("Title wajib diisi")
    .trim()
    .min(5, "Title minimal 5 karakter")
    .max(100, "Title maksimal 100 karakter"),
  description: z
    .string("Description wajib diisi")
    .trim()
    .min(20, "Description minimal 20 karakter"),
  salary: z
    .number("Salary harus berupa angka")
    .int("Salary harus berupa bilangan bulat")
    .positive("Salary harus lebih dari 0")
    .optional(),
  location: z
    .string()
    .trim()
    .min(2, "Location minimal 2 karakter")
    .max(100, "Location maksimal 100 karakter")
    .optional(),
  requirements: z
    .string()
    .trim()
    .min(10, "Requirements minimal 10 karakter")
    .optional(),
  // workType: z.enum(workType).optional(),
});

export type JobPostPayload = z.infer<typeof createJobPostSchema>;

export const createJobPostRequestSchema = z.object({
    body : createJobPostSchema
})