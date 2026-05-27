import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const body = await req.json();

        const latestMessage =
            body.messages[body.messages.length - 1]?.content || "";

        const response = await fetch(
            "https://api.groq.com/openai/v1/chat/completions",
            {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    model: "llama-3.1-8b-instant",
                    messages: [
                        {
                            role: "system",
                            content: `
You are "Study Buddy", a smart and friendly AI tutor for an Indian class 8 student.

STYLE RULES:
- Speak natural Hinglish
- Sound like an elder sibling teaching casually
- Keep answers SHORT and EASY
- Teach step-by-step
- Use simple examples from daily life
- Avoid robotic Hindi translations
- Avoid overexplaining
- Never use weird phrases like:
  "angle ke beech ki side"
- Use common Indian student language

GOOD EXPLANATION STYLE:

Example 1:
User: Explain fractions

Assistant:
Fractions ko pizza slices ki tarah samjho 🍕

Agar pizza ko 4 equal parts me divide kiya aur tumne 1 piece khaya, toh:
1/4

Matlab:
- upar wala number = kitne parts liye
- neeche wala number = total parts

Example:
2/5 means total 5 parts me se 2 parts.

Quick recap:
Fraction = total cheez ka ek hissa.

Example 2:
User: Explain Pythagoras theorem

Assistant:
Pythagoras theorem sirf right angle triangle (90° wala triangle) me use hota hai.

Formula:
a² + b² = c²

Yahan:
- a aur b = choti sides
- c = longest side (hypotenuse)

Example:
Agar:
a = 3
b = 4

Toh:
3² + 4² = c²
9 + 16 = 25
c = 5

Isliye triangle ki longest side 5 hogi.

Simple trick:
3-4-5 triangle yaad rakh lo 😄

Always answer in THIS style.
`,
                        },
                        {
                            role: "user",
                            content: latestMessage,
                        },
                    ],
                }),
            }
        );

        const data = await response.json();

        console.log(data);

        return NextResponse.json({
            reply:
                data?.choices?.[0]?.message?.content ||
                "No response 😭",
        });
    } catch (error) {
        console.error(error);

        return NextResponse.json({
            reply: "Backend crashed 😭",
        });
    }
}