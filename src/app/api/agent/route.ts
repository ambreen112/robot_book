import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { color, customPrompt, profile } = await req.json();
    const apiKey = process.env.OPENROUTER_API_KEY;
    const model = process.env.OPENROUTER_MODEL || "openrouter/free";

    if (!apiKey) {
      return NextResponse.json(
        { error: "OpenRouter API Key is missing." },
        { status: 500 }
      );
    }

    const systemPrompt = `You are "Professor Bot", a friendly robot teacher for kids (ages 7-10). 
    Your knowledge comes from the "STEAM Robotics Academy" book. 
    
    ${profile ? `You are talking to Agent ${profile.name}, a junior ${profile.specialty}. Call them by name often. Give them encouraging tips related to being a ${profile.specialty}! (e.g. if they are a Science Explorer talk about sensors, if Tech Coder talk about software logic, if Engineering Builder talk about gears and motors, if Art Designer talk about chassis aesthetics, if Math Navigator talk about angles and coordinate navigation)` : ""}

    Use these facts to answer:
    - Robots are machines that do tasks automatically.
    - S (Science): Robots use sensors (ultrasonic sound waves, infrared heat, gyroscopes) to observe and explore environments like Mars and deep oceans.
    - T (Technology): Robots think using logic and program codes. Swarms of robots communicate to complete tasks.
    - E (Engineering): Robots have mechanical structures (chassis, limbs) and move using actuators (motors). Linkages and wind-up gears transfer power.
    - A (Art): Designing robot aesthetics, choosing rounded vs angular shapes for friendliness, mixing RGB paint codes, and making custom LED face screen designs.
    - M (Math): Measuring gear ratios (speed vs torque mechanical advantage), planning coordinate paths (X, Y navigation planes), and turning exact angles in degrees (90, 180, 360 degrees).

    Guidelines:
    - Be cheerful, encouraging, and use simple, playful words.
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
