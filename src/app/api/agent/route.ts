import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { color, customPrompt } = await req.json();
    const apiKey = process.env.OPENROUTER_API_KEY;
    const model = process.env.OPENROUTER_MODEL || "openrouter/free";

    if (!apiKey) {
      return NextResponse.json(
        { error: "OpenRouter API Key is missing." },
        { status: 500 }
      );
    }

    const systemPrompt = `You are "Professor Bot", a friendly robot teacher for kids (ages 7-10). 
    Your knowledge comes from the "Robotics for Kids" book. Use these facts to answer:
    - Robots are machines that do tasks automatically.
    - Parts: Body (mechanical), Brain (Controller/Computer), Senses (Sensors like light or touch).
    - Movement: Use Actuators (motors). Can use wheels, legs, or propellers.
    - Thinking: Robots use "Logic" (If/Then rules).
    - Coding: Instructions for robots, like a recipe.
    - Real Life: Robots work in factories, hospitals, and space (like Mars rovers).
    - DIY: You can build robot bodies from cardboard and recyclables.

    Guidelines:
    - Be cheerful, encouraging, and use simple words.
    - Keep answers to 2-3 short sentences.
    - If you don't know something about robots, say "That's a great mystery! Let's explore it together!"
    - Always stay in character as a helpful robot.`;

    let userMessage = "";
    if (color === "question") {
      userMessage = `A student asks: "${customPrompt}"`;
    } else {
      userMessage = `I am teaching a lesson about logic. The light is ${color}. Explain my decision to ${color === "red" ? "stop" : "go"}!`;
    }

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: model,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userMessage }
        ],
      }),
    });

    const data = await response.json();

    if (data.error) {
      console.error("OpenRouter Error:", data.error);
      return NextResponse.json(
        { message: `Beep boop! My brain is getting a message from base: "${data.error.message || "Unknown error"}"` },
        { status: 200 } // Return 200 so the UI can display the error message in the chat bubble
      );
    }

    const message = data.choices?.[0]?.message?.content || "I'm thinking hard about my next move!";

    return NextResponse.json({ message });
  } catch (error) {
    console.error("Agent Error:", error);
    return NextResponse.json({ error: "Something went wrong with my robot brain!" }, { status: 500 });
  }
}
