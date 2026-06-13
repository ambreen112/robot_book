"use client";

import { useState } from "react";

const steps = [
  {
    title: "1. Gather Your Materials",
    description: "Find a box for the body, bottle caps for eyes, and some tape.",
    emoji: "📦"
  },
  {
    title: "2. Build the Body",
    description: "Tape your boxes together to make the robot's head and chest.",
    emoji: "✂️"
  },
  {
    title: "3. Add the Senses",
    description: "Glue on bottle caps or draw buttons to give your robot a face!",
    emoji: "👀"
  },
  {
    title: "4. Power Up!",
    description: "Use foil or wires to make it look like your robot has energy.",
    emoji: "⚡"
  }
];

export default function BuildActivity() {
  const [currentStep, setCurrentStep] = useState(0);

  return (
    <div className="bg-gradient-to-br from-orange-50 to-amber-100 p-8 rounded-3xl border-4 border-orange-200 shadow-xl my-12">
      <h3 className="text-3xl font-bold text-orange-800 mb-6 flex items-center">
        <span className="mr-3">🛠️</span> Activity: The Cardboard Bot
      </h3>
      
      <div className="bg-white rounded-2xl p-6 shadow-md mb-8">
        <div className="flex items-center mb-4">
          <div className="text-5xl mr-4">{steps[currentStep].emoji}</div>
          <div>
            <h4 className="text-xl font-bold text-slate-800">{steps[currentStep].title}</h4>
            <p className="text-slate-600">{steps[currentStep].description}</p>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
          <div 
            className="bg-orange-500 h-full transition-all duration-500" 
            style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="flex justify-between items-center">
        <button
          onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
          disabled={currentStep === 0}
          className="px-6 py-2 bg-white text-orange-600 font-bold rounded-xl border-2 border-orange-200 hover:bg-orange-50 disabled:opacity-30 transition-colors"
        >
          Previous
        </button>
        
        <span className="font-bold text-orange-800">
          Step {currentStep + 1} of {steps.length}
        </span>

        <button
          onClick={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))}
          disabled={currentStep === steps.length - 1}
          className="px-6 py-2 bg-orange-500 text-white font-bold rounded-xl shadow-lg hover:bg-orange-600 disabled:opacity-30 transition-colors"
        >
          Next Step
        </button>
      </div>

      {currentStep === steps.length - 1 && (
        <div className="mt-8 p-4 bg-green-500 text-white rounded-xl text-center animate-bounce font-bold">
          🎉 Your robot is ready for adventure!
        </div>
      )}
    </div>
  );
}
