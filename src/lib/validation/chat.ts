import { z } from "zod";

export const chatRequestSchema = z.object({
  sessionId: z.string().uuid(),
  message: z.string().min(1, "Wiadomość nie może być pusta").max(2000),
  meta: z.record(z.string()).optional(),
});

export type ChatRequest = z.infer<typeof chatRequestSchema>;

export const chatResponseSchema = z.object({
  reply: z.string(),
  sessionId: z.string().optional(),
  actions: z.array(z.record(z.unknown())).optional(),
});

export type ChatResponse = z.infer<typeof chatResponseSchema>;
