"use client";

import { useState } from "react";
import Image from "next/image";

const aiTools = [
  {
    name: "ChatGPT",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg",
    description:
      "Conversational AI assistant by OpenAI capable of reasoning, coding, and creative writing.",
    link: "https://chat.openai.com/",
  },
  {
    name: "Midjourney",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/2/24/Midjourney_Emblem.svg",
    description:
      "AI art generator that creates visuals from text prompts via Discord.",
    link: "https://www.midjourney.com/",
  },
  {
    name: "Claude",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/8/8a/Claude_AI_logo.svg",
    description:
      "AI assistant by Anthropic focused on safety and high-context reasoning.",
    link: "https://claude.ai/",
  },
  {
    name: "Gemini (Google Bard)",
    image:
      "https://registry.npmmirror.com/@lobehub/icons-static-png/latest/files/light/gemini-color.png",
    description: "Google’s multimodal AI across text, image, and code.",
    link: "https://gemini.google.com/",
  },
  {
    name: "Perplexity AI",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRozMZpjL1XFuNpy-nxdALJkrWzls-rGGxLow&s",
    description:
      "AI-powered search that blends web results with conversational context.",
    link: "https://www.perplexity.ai/",
  },
  {
    name: "Notion AI",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/e/e9/Notion-logo.svg",
    description:
      "AI writing assistant inside Notion to draft, summarize, and brainstorm.",
    link: "https://www.notion.so/product/ai",
  },
];

export default function Home() {
  const [activeTool, setActiveTool] = useState<any>(null);
  const [prompt, setPrompt] = useState("");

  async function handleSendPrompt() {
    if (!prompt.trim()) return alert("Please enter a message");

    const res = await fetch("/api/sendPrompt", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ aiName: activeTool.name, message: prompt }),
    });

    const data = (await res.json()) as { message: string };
    alert(data.message);
    setPrompt("");
    setActiveTool(null);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-200 dark:from-gray-900 dark:to-gray-800 py-16 px-6 relative">
      <main className="max-w-6xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl font-bold mb-6 text-gray-900 dark:text-white">
          🚀 Explore Top AI Amazing Tools
        </h1>
        <p className="text-gray-600 dark:text-gray-300 mb-12 text-lg">
          Discover the best AI tools that are shaping the future of
          productivity, creativity, and automation.
        </p>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {aiTools.map((tool) => (
            <div
              key={tool.name}
              className="group bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-xl transition-all border border-gray-200 dark:border-gray-700 overflow-hidden hover:-translate-y-1"
            >
              <div className="relative w-full h-48 bg-gray-100 dark:bg-gray-700">
                <Image
                  src={tool.image}
                  alt={tool.name}
                  fill
                  className="object-contain p-6 transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-6 text-left">
                <h2 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                  {tool.name}
                </h2>
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
                  {tool.description}
                </p>

                <div className="flex gap-3">
                  <button
                    onClick={() => setActiveTool(tool)}
                    className="flex-1 text-center bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg text-sm transition"
                  >
                    Send Prompt
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      <footer className="mt-16 text-center text-gray-500 dark:text-gray-400">
        Built with ❤️ using Next.js & Tailwind CSS
      </footer>

      {/* Chat Modal */}
      {activeTool && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl w-96 shadow-xl relative">
            <button
              onClick={() => setActiveTool(null)}
              className="absolute top-2 right-3 text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
            <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
              Chat with {activeTool.name}
            </h2>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) =>
                e.key === "Enter" &&
                !e.shiftKey &&
                (e.preventDefault(), handleSendPrompt())
              }
              placeholder="Type your message..."
              className="w-full h-28 p-3 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white"
            />
            <button
              onClick={handleSendPrompt}
              className="mt-3 w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg transition"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
