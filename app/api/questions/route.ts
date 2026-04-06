import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

const client = new Anthropic();

export async function POST(req: NextRequest) {
  try {
    const { topic, count = 10 } = await req.json();

    if (!topic || typeof topic !== "string") {
      return NextResponse.json({ error: "topic is required" }, { status: 400 });
    }

    const message = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 2048,
      messages: [
        {
          role: "user",
          content: `Generate ${count} Swedish trivia questions about the topic: "${topic}".
The questions should be challenging but fair for a Swedish TV game show audience.
Questions should be in Swedish.
Return ONLY a valid JSON array with no extra text, in this exact format:
[
  {"text": "Frågetext här?", "answer": "Svaret här"},
  ...
]`,
        },
      ],
    });

    const content = message.content[0];
    if (content.type !== "text") {
      return NextResponse.json({ error: "Unexpected response type" }, { status: 500 });
    }

    const jsonMatch = content.text.match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
      return NextResponse.json({ error: "Could not parse questions" }, { status: 500 });
    }

    const questions = JSON.parse(jsonMatch[0]);
    return NextResponse.json({ questions });
  } catch (err) {
    console.error("Questions API error:", err);
    return NextResponse.json({ error: "Failed to generate questions" }, { status: 500 });
  }
}
