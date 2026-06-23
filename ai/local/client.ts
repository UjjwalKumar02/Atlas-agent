import OpenAI from "openai";

export function createLocalClient({ apiKey }: { apiKey: string }) {
  return new OpenAI({
    apiKey,
    baseURL: "http://localhost:12434/engines/v1",
  });
}
