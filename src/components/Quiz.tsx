"use client";

import { useState } from "react";

interface QuizProps {
  question: string;
  options: string[];
  answer: string;
  reward?: {
    id: string;
    name: string;
    icon: string;
  };
}

export default function Quiz({ question, options, answer, reward }: QuizProps) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);

  const handleSubmit = () => {
    if (selectedOption) {
      setShowResult(true);
      if (selectedOption === answer && reward) {
        unlockReward();
      }
    }
  };

  const unlockReward = () => {
    const saved = localStorage.getItem("robot-parts");
    const parts = saved ? JSON.parse(saved) : [];
    
    // Check if already unlocked
    if (!parts.some((p: any) => p.id === reward?.id)) {
      const newParts = [...parts, reward];
      localStorage.setItem("robot-parts", JSON.stringify(newParts));
      // Notify other components (RobotBuilder)
      window.dispatchEvent(new Event("robot-part-unlocked"));
    }
  };

  const handleReset = () => {
    setSelectedOption(null);
    setShowResult(false);
  };

  const isCorrect = selectedOption === answer;

  return (
    <div className="bg-white p-6 rounded-2xl border-4 border-dashed border-indigo-200 shadow-inner">
      <h3 className="text-2xl font-bold mb-4 text-indigo-700">Mini Quiz! 🧠</h3>
      <p className="text-xl mb-6 text-slate-700">{question}</p>

      {!showResult ? (
        <div className="space-y-3">
          {options.map((option) => (
            <button
              key={option}
              onClick={() => setSelectedOption(option)}
              className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                selectedOption === option
                  ? "border-indigo-500 bg-indigo-50 shadow-md"
                  : "border-slate-100 hover:border-indigo-300 hover:bg-slate-50"
              }`}
            >
              <span className="text-lg font-medium">{option}</span>
            </button>
          ))}
          <button
            onClick={handleSubmit}
            disabled={!selectedOption}
            className="mt-6 w-full bg-indigo-600 text-white py-3 rounded-xl font-bold text-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Check Answer
          </button>
        </div>
      ) : (
        <div className="text-center space-y-4 animate-in fade-in zoom-in duration-300">
          {isCorrect ? (
            <div className="p-6 bg-green-100 rounded-xl">
              <span className="text-5xl mb-2 block">🌟</span>
              <h4 className="text-2xl font-bold text-green-700">Correct! Well done!</h4>
              {reward && (
                <div className="mt-4 p-4 bg-white rounded-2xl border-2 border-green-200 animate-bounce">
                  <p className="text-sm font-bold text-green-800 uppercase tracking-widest mb-1">New Part Unlocked!</p>
                  <div className="flex items-center justify-center gap-3">
                    <span className="text-4xl">{reward.icon}</span>
                    <span className="text-xl font-black text-slate-800">{reward.name}</span>
                  </div>
                </div>
              )}
              <p className="text-green-600 mt-2 font-medium">You're becoming a robotics expert!</p>
            </div>
          ) : (
            <div className="p-6 bg-red-100 rounded-xl">
              <span className="text-5xl mb-2 block">🧐</span>
              <h4 className="text-2xl font-bold text-red-700">Not quite...</h4>
              <p className="text-red-600 mt-2 font-medium">Try reading the chapter again!</p>
            </div>
          )}
          <button
            onClick={handleReset}
            className="text-indigo-600 font-bold hover:underline"
          >
            Try Again
          </button>
        </div>
      )}
    </div>
  );
}
