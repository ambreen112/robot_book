"use client";

import { useState } from "react";

export default function RobotTutor() {
  const [isOpen, setIsOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const askRobot = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;

    setIsLoading(true);
    setAnswer("");

    // Get profile for personalization
    const profileSaved = localStorage.getItem("robot-engineer-profile");
    const profile = profileSaved ? JSON.parse(profileSaved) : null;

    try {
      const response = await fetch("/api/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          color: "question", 
          customPrompt: question,
          profile // Pass profile to API
        }),
      });

      const data = await response.json();
      setAnswer(data.message);
    } catch (error) {
      setAnswer("Beep boop! My circuits are tangled. Try asking again!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chat Window */}
      {isOpen && (
        <div className="bg-white rounded-3xl shadow-2xl w-80 mb-4 border-4 border-orange-400 overflow-hidden animate-in slide-in-from-bottom-4 duration-300">
          <div className="bg-orange-500 p-4 text-white flex justify-between items-center">
            <h3 className="font-bold flex items-center gap-2">
              <span>🤖</span> Ask Professor Bot
            </h3>
            <button onClick={() => setIsOpen(false)} className="hover:rotate-90 transition-transform">✕</button>
          </div>
          
          <div className="p-4 h-64 overflow-y-auto bg-orange-50/30 flex flex-col gap-3">
            <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm border border-orange-100 text-sm">
              Hi! I'm Professor Bot. Ask me anything about robots! 🛠️
            </div>
            
            {answer && (
              <div className="bg-orange-100 p-3 rounded-2xl rounded-tl-none shadow-sm border border-orange-200 text-sm">
                {answer}
              </div>
            )}
            
            {isLoading && (
              <div className="flex gap-1 items-center p-2">
                <div className="w-2 h-2 bg-orange-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-orange-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                <div className="w-2 h-2 bg-orange-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
              </div>
            )}
          </div>

          <form onSubmit={askRobot} className="p-3 border-t bg-white flex gap-2">
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="How do robots walk?"
              className="flex-grow p-2 text-sm border-2 border-orange-100 rounded-xl focus:outline-none focus:border-orange-400"
            />
            <button 
              type="submit" 
              disabled={isLoading}
              className="bg-orange-500 text-white p-2 rounded-xl hover:bg-orange-600 disabled:opacity-50"
            >
              ➔
            </button>
          </form>
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-orange-500 text-white w-16 h-16 rounded-full shadow-xl flex items-center justify-center text-3xl hover:scale-110 active:scale-95 transition-all border-4 border-white"
      >
        {isOpen ? "✕" : "🤖"}
      </button>
    </div>
  );
}
