"use client";

import { useState } from "react";

export default function LogicLab() {
  const [ifValue, setIfValue] = useState("Sensor sees a wall");
  const [thenValue, setThenValue] = useState("Turn Left");
  const [isRunning, setIsRunning] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);

  const runLogic = () => {
    setIsRunning(true);
    setLogs((prev) => [`[Logic] If ${ifValue} then ${thenValue}...`, ...prev]);
    
    setTimeout(() => {
      setIsRunning(false);
      setLogs((prev) => [`[Robot] *Beep!* Action complete: ${thenValue}`, ...prev]);
    }, 1500);
  };

  return (
    <div className="bg-white rounded-3xl p-8 shadow-2xl border-4 border-purple-500 overflow-hidden relative">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-black text-slate-800">🕹️ Logic Lab</h2>
        <span className="bg-purple-100 text-purple-700 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">Simulation Active</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        {/* Logic Inputs */}
        <div className="space-y-6">
          <div className="p-6 bg-purple-50 rounded-2xl border-2 border-purple-100">
            <label className="block text-sm font-black text-purple-800 uppercase mb-3 tracking-tighter">IF (The Trigger)</label>
            <select 
              value={ifValue}
              onChange={(e) => setIfValue(e.target.value)}
              className="w-full p-4 rounded-xl border-2 border-white bg-white font-bold text-slate-700 focus:border-purple-500 outline-none transition-all"
            >
              <option>Sensor sees a wall</option>
              <option>Battery is low</option>
              <option>A human says 'Hello'</option>
              <option>It gets dark</option>
              <option>Sensor sees a red light</option>
            </select>
          </div>

          <div className="p-6 bg-indigo-50 rounded-2xl border-2 border-indigo-100">
            <label className="block text-sm font-black text-indigo-800 uppercase mb-3 tracking-tighter">THEN (The Action)</label>
            <select 
              value={thenValue}
              onChange={(e) => setThenValue(e.target.value)}
              className="w-full p-4 rounded-xl border-2 border-white bg-white font-bold text-slate-700 focus:border-indigo-500 outline-none transition-all"
            >
              <option>Turn Left</option>
              <option>Go to charging station</option>
              <option>Wave its metal arm</option>
              <option>Turn on its lights</option>
              <option>Stop moving</option>
              <option>Say 'Beep Boop!'</option>
            </select>
          </div>

          <button
            onClick={runLogic}
            disabled={isRunning}
            className={`w-full py-6 rounded-2xl font-black text-xl transition-all shadow-lg ${
              isRunning 
              ? "bg-slate-200 text-slate-400 cursor-not-allowed" 
              : "bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:scale-105 active:scale-95 shadow-purple-200"
            }`}
          >
            {isRunning ? "PROCESSING..." : "RUN LOGIC ➔"}
          </button>
        </div>

        {/* Robot Visualization */}
        <div className="bg-slate-900 rounded-3xl p-6 flex flex-col items-center justify-center relative min-h-[300px] overflow-hidden">
          <div className={`text-8xl transition-all duration-500 ${isRunning ? "animate-bounce" : "hover:rotate-12"}`}>
            🤖
          </div>
          
          <div className="mt-8 w-full bg-black/40 p-4 rounded-xl font-mono text-xs text-green-400 h-32 overflow-y-auto">
            <p className="opacity-50"># Robot System Logs...</p>
            {logs.map((log, i) => (
              <p key={i} className="mb-1">{log}</p>
            ))}
          </div>

          {/* Scanners */}
          {isRunning && (
            <>
              <div className="absolute top-1/2 left-0 w-full h-1 bg-green-500/20 animate-pulse"></div>
              <div className="absolute top-0 left-1/2 w-1 h-full bg-green-500/20 animate-pulse"></div>
            </>
          )}
        </div>
      </div>

      <div className="text-center text-slate-400 text-xs font-medium italic">
        "Logic is the recipe for robot thinking!" — Professor Bot
      </div>
    </div>
  );
}
