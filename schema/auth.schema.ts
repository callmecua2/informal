import { z } from "zod";

//signup payload schema

export const registerSchema = z.object({
  email: z
    .email("Format email tidak valid")
    .trim()
    .toLowerCase()
    .max(255, "Email maksimal 255 karakter"),
  firstName: z
    .string("First name wajib diisi")
    .trim()
    .min(2, "First name minimal 2 karakter")
    .max(50, "First name maksimal 50 karakter"),
  lastName: z
    .string("Last name harus berupa teks")
    .trim()
    .min(1, "Last name tidak boleh kosong")
    .max(50, "Last name maksimal 50 karakter")
    .optional(),
  password: z
    .string("Password wajib diisi")
    .min(8, "Password minimal 8 karakter")
    .max(72, "Password maksimal 72 karakter"),
});

// Wrapper untuk middleware validate() Anda
export const registerRequestSchema = z.object({
  body: registerSchema,
});

export type RegisterPayload = z.infer<typeof registerSchema>;


//login payload schema

export const loginSchema = z.object({
  body: z.object({
    email: z
      .string("Email wajib diisi dan harus berupa string")
      .trim()
      .toLowerCase()
      .pipe(z.email("Format email tidak valid")),
    password: z
      .string("Password wajib diisi dan harus berupa string")
      .min(8, "Password minimal 8 karakter"),
  }),
});

export type LoginInput = z.infer<typeof loginSchema>["body"];