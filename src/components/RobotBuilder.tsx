"use client";

import { useState, useEffect } from "react";

interface RobotPart {
  id: string;
  name: string;
  icon: string;
}

export default function RobotBuilder() {
  const [unlockedParts, setUnlockedParts] = useState<RobotPart[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("robot-parts");
    if (saved) {
      setUnlockedParts(JSON.parse(saved));
    }

    const handleStorageChange = () => {
      const updated = localStorage.getItem("robot-parts");
      if (updated) setUnlockedParts(JSON.parse(updated));
    };

    window.addEventListener("storage", handleStorageChange);
    // Custom event for same-page updates
    window.addEventListener("robot-part-unlocked", handleStorageChange);
    
    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("robot-part-unlocked", handleStorageChange);
    };
  }, []);

  return (
    <div className="bg-white rounded-3xl p-6 shadow-xl border-4 border-indigo-200">
      <h3 className="text-xl font-bold text-indigo-800 mb-4 flex items-center gap-2">
        <span>🤖</span> Your Custom Robot
      </h3>
      
      <div className="relative w-full h-64 bg-indigo-50 rounded-2xl flex items-center justify-center border-2 border-dashed border-indigo-100 overflow-hidden">
        {unlockedParts.length === 0 ? (
          <p className="text-indigo-300 text-center px-4 italic">
            Pass quizzes to earn parts and build your robot!
          </p>
        ) : (
          <div className="grid grid-cols-4 gap-4 p-4">
            {unlockedParts.map((part) => (
              <div 
                key={part.id} 
                className="group relative flex flex-col items-center justify-center bg-white p-2 rounded-xl shadow-sm border border-indigo-100 hover:scale-110 transition-transform"
                title={part.name}
              >
                <span className="text-3xl">{part.icon}</span>
                <span className="absolute -bottom-8 bg-indigo-600 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                  {part.name}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Decorative elements for the "Blueprint" look */}
        <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-indigo-200"></div>
        <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-indigo-200"></div>
        <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-indigo-200"></div>
        <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-indigo-200"></div>
      </div>

      <div className="mt-4 flex justify-between items-center text-xs font-bold uppercase tracking-wider text-indigo-400">
        <span>Parts Collected</span>
        <span className="bg-indigo-100 text-indigo-600 px-2 py-0.5 rounded-full">
          {unlockedParts.length} / 15
        </span>
      </div>
    </div>
  );
}
