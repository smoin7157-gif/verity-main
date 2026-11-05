import { createHash, randomBytes } from "crypto";

export function generatePlaintextToken(): string {
  return `verity_${randomBytes(32).toString("base64url")}`;
}

export function hashToken(plaintext: string): string {
  return createHash("sha256").update(plaintext, "utf8").digest("hex");
}
