import { z } from "zod";

export const aiScoreResponseSchema = z.object({
  score: z.number().int().min(0).max(100),
  substance: z.number().min(0).max(100),
  relevance: z.number().min(0).max(100),
  quality: z.number().min(0).max(100),
  summary: z.string().min(1).max(2000),
  skills_demonstrated: z.array(z.string()).default([]),
  flags: z
    .array(z.enum(["padding", "formatting-only", "duplicate"]))
    .default([]),
});

export type AiScoreResponse = z.infer<typeof aiScoreResponseSchema>;

export function parseAiScoreJson(raw: string): AiScoreResponse {
  const trimmed = raw.trim();
  const unfenced = trimmed
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
  const parsed = JSON.parse(unfenced) as unknown;
  return aiScoreResponseSchema.parse(parsed);
}
