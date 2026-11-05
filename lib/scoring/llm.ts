function getApiKey(): string | undefined {
  return process.env.OPENAI_API_KEY ?? process.env.AI_API_KEY;
}

export function getModelName(): string {
  return (
    process.env.AI_MODEL ??
    process.env.OPENAI_MODEL ??
    "gpt-4o-mini"
  );
}

export async function chatCompletionJson(input: {
  system: string;
  user: string;
}): Promise<string> {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error("SCORING_SKIPPED_NO_API_KEY");
  }

  const baseUrl = (
    process.env.AI_BASE_URL ??
    process.env.OPENAI_BASE_URL ??
    "https://api.openai.com/v1"
  ).replace(/\/$/, "");

  const response = await fetch(`${baseUrl}/chat/completions`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: getModelName(),
      temperature: 0.2,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: input.system },
        { role: "user", content: input.user },
      ],
    }),
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`LLM HTTP ${response.status}: ${body.slice(0, 500)}`);
  }

  const data = (await response.json()) as {
    choices?: { message?: { content?: string } }[];
  };

  const content = data.choices?.[0]?.message?.content;
  if (!content) {
    throw new Error("LLM returned empty content");
  }

  return content;
}

export function hasScoringApiKey(): boolean {
  return Boolean(getApiKey());
}
