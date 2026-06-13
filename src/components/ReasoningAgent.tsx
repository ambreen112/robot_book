"use client";

import { useState } from "react";

export default function ReasoningAgent() {
  const [decision, setDecision] = useState<string | null>(null);
  const [explanation, setExplanation] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleDecision = async (color: "red" | "green") => {
    setIsLoading(true);
    setDecision(color === "red" ? "🚦 Robot stops!" : "🚦 Robot goes forward!");
    setExplanation(null);

    try {
      const response = await fetch("/api/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ color }),
      });
      
      const data = await response.json();
      if (data.message) {
        setExplanation(data.message);
      } else if (data.error) {
        setExplanation("Oops! My brain is a bit fuzzy. " + data.error);
      }
    } catch (error) {
      setExplanation("Oh no! I lost my connection to the robot base!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-sky-50 rounded-3xl p-8 my-10 border-4 border-dashed border-sky-200">
      <h3 className="text-2xl font-bold text-sky-800 mb-6 text-center">
        Try it! How does the robot think?
      </h3>
      
      <div className="flex flex-col items-center gap-8">
        <div className="flex gap-4">
          <button
            onClick={() => handleDecision("red")}
            disabled={isLoading}
            className="px-6 py-4 bg-red-500 hover:bg-red-600 disabled:opacity-50 text-white font-bold rounded-2xl shadow-lg transform active:scale-95 transition-all flex items-center gap-2"
          >
            <span className="text-2xl">🔴</span> Red Light
          </button>
          
          <button
            onClick={() => handleDecision("green")}
            disabled={isLoading}
            className="px-6 py-4 bg-green-500 hover:bg-green-600 disabled:opacity-50 text-white font-bold rounded-2xl shadow-lg transform active:scale-95 transition-all flex items-center gap-2"
          >
            <span className="text-2xl">🟢</span> Green Light
          </button>
        </div>

        <div className="min-h-[160px] flex flex-col items-center justify-center w-full max-w-lg">
          {isLoading ? (
            <div className="flex flex-col items-center gap-4">
              <div className="w-12 h-12 border-4 border-sky-400 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-sky-600 font-bold animate-pulse text-center">Robot is thinking...</p>
            </div>
          ) : decision ? (
            <div className="bg-white px-8 py-6 rounded-2xl shadow-md border-2 border-sky-100 animate-in fade-in zoom-in duration-300 w-full">
              <p className="text-3xl font-black text-slate-800 text-center italic mb-4">
                {decision}
              </p>
              {explanation && (
                <div className="bg-sky-50 p-4 rounded-xl border border-sky-100 relative">
                  <div className="absolute -top-3 left-6 bg-sky-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                    AI Thought Process
                  </div>
                  <p className="text-slate-700 text-center font-medium leading-relaxed">
                    "{explanation}"
                  </p>
                </div>
              )}
            </div>
          ) : (
            <p className="text-slate-400 font-medium italic">
              Click a light to see the robot's decision!
            </p>
          )}
        </div>

        <div className="text-sm text-sky-600 bg-sky-100/50 px-4 py-2 rounded-full font-medium">
          Powered by an AI Robot Brain
        </div>
      </div>
    </div>
  );
}
