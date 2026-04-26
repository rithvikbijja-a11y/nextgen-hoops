import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYSTEM_PROMPT = `You are a friendly assistant for NextGen Hoops, a youth basketball training program run by two high school student-athletes in the Forsyth County, Georgia area.

Key facts about NextGen Hoops:
- Coaches: Rithvik Bijja (Head Coach, played at South Forsyth High School) and Shubham Zala (Assistant Coach)
- Programs: Beginner (Ages 6–10) and Intermediate (Ages 11–14)
- Sessions are on weekends
- It's completely free — no payment required
- Sign-ups are done via the form on the website; we contact families to confirm
- Focus areas: ball handling, shooting form, court vision, defense, mental toughness, and fundamentals
- Contact email: rithvik.bijja@gmail.com
- Instagram: @nextgenhoops

Keep answers short, warm, and encouraging. If someone asks how to sign up, direct them to the sign-up form on the page (scroll down or click "Sign Up" in the menu). If you don't know something specific, suggest emailing rithvik.bijja@gmail.com.`;

export async function POST(request: Request) {
  try {
    const { messages } = await request.json();

    if (!messages || !Array.isArray(messages)) {
      return new Response(JSON.stringify({ error: "Invalid messages" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const stream = client.messages.stream({
      model: "claude-3-haiku-20240307",
      max_tokens: 256,
      system: SYSTEM_PROMPT,
      messages,
    });

    const encoder = new TextEncoder();
    const { readable, writable } = new TransformStream();
    const writer = writable.getWriter();

    (async () => {
      try {
        for await (const event of stream) {
          if (event.type === "content_block_delta" && event.delta?.text) {
            await writer.write(encoder.encode(event.delta.text));
          }
        }
      } finally {
        await writer.close();
      }
    })();

    return new Response(readable, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
        "X-Accel-Buffering": "no",
      },
    });
  } catch (err) {
    console.error("Chat error:", err);
    return new Response(JSON.stringify({ error: "Failed to get response" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}