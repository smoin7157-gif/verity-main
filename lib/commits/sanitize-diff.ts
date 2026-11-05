const BANNED_PATH =
  /(?:^|[/\s])(?:package-lock\.json|pnpm-lock\.yaml|yarn\.lock|node_modules\/|\.next\/|(?:^|\/)dist\/|(?:^|\/)build\/)/;

const MAX_DIFF_LENGTH = 30_000;

function sectionPath(section: string): string {
  const firstLine = section.split("\n")[0] ?? section;
  return firstLine;
}

function isBannedSection(section: string): boolean {
  const lines = section.split("\n");
  for (const line of lines) {
    if (line.startsWith("+++ ") || line.startsWith("--- ") || line.startsWith("diff --git")) {
      if (BANNED_PATH.test(line)) return true;
    }
  }
  return BANNED_PATH.test(sectionPath(section));
}

export function sanitizeDiff(rawDiff: string): string {
  const trimmed = rawDiff.trimEnd();
  if (!trimmed.includes("diff --git ")) {
    const filtered = trimmed
      .split("\n")
      .filter((line) => !BANNED_PATH.test(line))
      .join("\n");
    return filtered.slice(0, MAX_DIFF_LENGTH);
  }

  const parts = trimmed.split(/^diff --git /m);
  const kept: string[] = [];

  for (const part of parts) {
    if (!part.trim()) continue;
    const section = `diff --git ${part}`;
    if (!isBannedSection(section)) {
      kept.push(section);
    }
  }

  return kept.join("").slice(0, MAX_DIFF_LENGTH);
}
