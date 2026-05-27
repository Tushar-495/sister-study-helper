"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { motion } from "framer-motion";

type Message = {
  role: "user" | "assistant";
  content: string;
};

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Namaste! 😊 Main tumhari study buddy hoon. Koi bhi question poochho.",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendMessage() {
    if (!input.trim()) return;

    const userMessage: Message = {
      role: "user",
      content: input,
    };

    const updatedMessages = [...messages, userMessage];

    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: [
            {
              role: "system",
              content: `
You are a kind Indian AI tutor for an 8th class student.

Rules:
- Speak in simple Hinglish
- Explain step by step
- Never shame mistakes
- Keep answers easy
- Use daily life examples
- Be friendly and encouraging
`,
            },
            ...updatedMessages,
          ],
        }),
      });

      const data = await response.json();

      setMessages([
        ...updatedMessages,
        {
          role: "assistant",
          content: data.reply || "Mujhe answer nahi mila 😭",
        },
      ]);
    } catch (error) {
      setMessages([
        ...updatedMessages,
        {
          role: "assistant",
          content: "Server error 😭",
        },
      ]);
    }

    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-purple-100 p-4">
      <div className="mx-auto flex h-[95vh] max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/50 bg-white/70 shadow-2xl backdrop-blur-xl">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              Study Buddy ✨
            </h1>
            <p className="text-sm text-slate-500">
              Your sister's personal AI teacher
            </p>
          </div>

          <div className="rounded-2xl bg-slate-900 px-4 py-2 text-sm text-white">
            Online
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 space-y-4 overflow-y-auto p-6">
          {messages.map((msg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${
                msg.role === "user"
                  ? "justify-end"
                  : "justify-start"
              }`}
            >
              <div
                className={`max-w-[80%] rounded-3xl px-5 py-3 text-sm shadow-md ${
                  msg.role === "user"
                    ? "rounded-br-md bg-slate-900 text-white"
                    : "rounded-bl-md bg-white text-slate-800"
                }`}
              >
                {msg.content}
              </div>
            </motion.div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="rounded-3xl rounded-bl-md bg-white px-5 py-3 text-sm text-slate-500 shadow-md">
                Thinking...
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <div className="border-t border-slate-200 p-4">
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Ask anything..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  sendMessage();
                }
              }}
              className="flex-1 rounded-2xl border border-slate-300 bg-white px-5 py-4 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-slate-500"
            />

            <button
              onClick={sendMessage}
              disabled={loading}
              className="flex items-center gap-2 rounded-2xl bg-slate-900 px-6 py-4 text-white transition hover:bg-slate-800 disabled:opacity-50"
            >
              <Send size={18} />
              Send
            </button>
          </div>

          {/* Quick Buttons */}
          <div className="mt-4 flex flex-wrap gap-2">
            {[
              "Explain fractions simply",
              "Help me with science",
              "Make short notes",
              "Ask me quiz questions",
            ].map((item) => (
              <button
                key={item}
                onClick={() => setInput(item)}
                className="rounded-full bg-white px-4 py-2 text-sm text-slate-700 shadow hover:bg-slate-100"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}