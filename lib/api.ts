import { Question } from "./types";

export async function fetchQuestions(topic: string, count = 10): Promise<Question[]> {
  const res = await fetch("/api/questions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ topic, count }),
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch questions: ${res.statusText}`);
  }

  const data = await res.json();
  return data.questions as Question[];
}
