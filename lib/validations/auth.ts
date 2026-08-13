import { z } from "zod";

export const loginSchema = z.object({
  provider: z.enum(["google"]),
});

export type LoginInput = z.infer<typeof loginSchema>;
