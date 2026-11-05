export type ScoreFlag =
  | "padding"
  | "formatting-only"
  | "duplicate"
  | (string & {});

export interface ScorePayload {
  substance: number;
  relevance: number;
  quality: number;
  summary: string;
  skills_demonstrated: string[];
  flags: ScoreFlag[];
}

export interface AiScoreResult {
  score: number;
  payload: ScorePayload;
}
