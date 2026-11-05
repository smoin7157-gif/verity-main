import { readFileSync } from "fs";
import { join } from "path";
import type { SeedData } from "@/types/verity";

let cached: SeedData | null = null;

export function getSeed(): SeedData {
  if (cached) return cached;
  const filePath = join(process.cwd(), "data", "seed.json");
  const raw = readFileSync(filePath, "utf-8");
  cached = JSON.parse(raw) as SeedData;
  return cached;
}
