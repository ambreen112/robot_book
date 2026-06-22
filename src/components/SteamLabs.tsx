"use client";

import { useState, useEffect } from "react";

type LabTab = "science" | "technology" | "engineering" | "art" | "math";

export default function SteamLabs() {
  const [activeTab, setActiveTab] = useState<LabTab>("science");

  // Science Lab State
  const [distance, setDistance] = useState(100); // in cm
  const [scienceTriggerWave, setScienceTriggerWave] = useState(false);
  const [scienceChallengeSuccess, setScienceChallengeSuccess] = useState(false);

  // Tech Lab State
  const [inputA, setInputA] = useState(false);
  const [inputB, setInputB] = useState(false);
  const [logicGate, setLogicGate] = useState<"AND" | "OR" | "XOR" | "NOT">("AND");

  // Engineering Lab State
  const [driverTeeth, setDriverTeeth] = useState(8);
  const [drivenTeeth, setDrivenTeeth] = useState(24);
  const [gearIsSpinning, setGearIsSpinning] = useState(true);

  // Art Lab State
  const [colorR, setColorR] = useState(120);
  const [colorG, setColorG] = useState(80);
  const [colorB, setColorB] = useState(255);
  const [faceExpression, setFaceExpression] = useState("Happy");
  const [decal, setDecal] = useState("Lightning");
  const [bodyType, setBodyType] = useState("Sleek");
  const [artSaved, setArtSaved] = useState(false);

  // Math Lab State
  const [mathSequence, setMathSequence] = useState<string[]>([]);
  const [robotPos, setRobotPos] = useState({ x: 0, y: 0, dir: "E" }); // dir: N, S, E, W
  const [mathStatus, setMathStatus] = useState<"idle" | "running" | "success" | "crashed">("idle");
  const [currentStepIndex, setCurrentStepIndex] = useState(-1);
  const targetPos = { x: 3, y: 2 };

  // Calculations for Science Lab
  // Speed of sound: 343 m/s = 0.0343 cm/microsecond
  // Time = 2 * distance / 0.0343
  const soundSpeed = 0.0343; // cm/us
  const echoTime = Math.round((2 * distance) / soundSpeed);

  useEffect(() => {
    // Check Science Lab secret challenge
    if (Math.abs(distance - 150) < 3) {
      setScienceChallengeSuccess(true);
    } else {
      setScienceChallengeSuccess(false);
    }
  }, [distance]);

  // Logic Gate Output Calculation
  let gateOutput = false;
  if (logicGate === "AND") gateOutput = inputA && inputB;
  else if (logicGate === "OR") gateOutput = inputA || inputB;
  else if (logicGate === "XOR") gateOutput = inputA !== inputB;
  else if (logicGate === "NOT") gateOutput = !inputA; // ignore B for NOT gate

  // Engineering Lab calculations
  const gearRatio = (drivenTeeth / driverTeeth).toFixed(2);
  const gearRatioFraction = `${drivenTeeth}:${driverTeeth}`;
  const driverSpeedClass = "animate-[spin_2s_linear_infinite]";
  // Driven gear rotation is opposite, and speed is scaled down by drivenTeeth / driverTeeth
  const drivenRotationTime = 2 * (drivenTeeth / driverTeeth);

  // Math Grid Navigator Run Simulation
  const runMathSim = async () => {
    if (mathSequence.length === 0) return;
    setMathStatus("running");
    let currentPos = { x: 0, y: 0, dir: "E" };
    setRobotPos({ ...currentPos });

    for (let i = 0; i < mathSequence.length; i++) {
      setCurrentStepIndex(i);
      const action = mathSequence[i];
      
      // Delay for step animation
      await new Promise((resolve) => setTimeout(resolve, 800));

      if (action === "Forward") {
        if (currentPos.dir === "E") currentPos.x += 1;
        else if (currentPos.dir === "W") currentPos.x -= 1;
        else if (currentPos.dir === "N") currentPos.y += 1; // Y goes up
        else if (currentPos.dir === "S") currentPos.y -= 1;
      } else if (action === "Left") {
        const dirs = ["E", "N", "W", "S"];
        const idx = dirs.indexOf(currentPos.dir);
        currentPos.dir = dirs[(idx + 1) % 4];
      } else if (action === "Right") {
        const dirs = ["E", "N", "W", "S"];
        const idx = dirs.indexOf(currentPos.dir);
        currentPos.dir = dirs[(idx + 3) % 4];
      }

      // Check wall crash (5x5 grid: x in [0, 4], y in [0, 4])
      if (currentPos.x < 0 || currentPos.x > 4 || currentPos.y < 0 || currentPos.y > 4) {
        setRobotPos({ ...currentPos });
        setMathStatus("crashed");
        return;
      }
      
      setRobotPos({ ...currentPos });
    }

    // Verify if target reached
    if (currentPos.x === targetPos.x && currentPos.y === targetPos.y) {
      setMathStatus("success");
    } else {
      setMathStatus("idle");
    }
  };

  const clearMath = () => {
    setMathSequence([]);
    setRobotPos({ x: 0, y: 0, dir: "E" });
    setMathStatus("idle");
    setCurrentStepIndex(-1);
  };

  const getDirSymbol = (dir: string) => {
    switch (dir) {
      case "N": return "▲";
      case "S": return "▼";
      case "E": return "►";
      case "W": return "◄";
      default: return "►";
    }
  };

  // Art Lab custom styles
  const mixedHexColor = `#${((1 << 24) + (colorR << 16) + (colorG << 8) + colorB).toString(16).slice(1).toUpperCase()}`;

  const saveArtCustomizer = () => {
    setArtSaved(true);
    // Unlocks a custom part in localStorage
    const saved = localStorage.getItem("robot-parts");
    const parts = saved ? JSON.parse(saved) : [];
    const customArtPart = {
      id: "art-custom-shell",
      name: `Art Paint (${mixedHexColor})`,
      icon: "🎨"
    };
    if (!parts.some((p: any) => p.id === customArtPart.id)) {
      parts.push(customArtPart);
      localStorage.setItem("robot-parts", JSON.stringify(parts));
      window.dispatchEvent(new Event("robot-part-unlocked"));
    }
    setTimeout(() => setArtSaved(false), 2000);
  };

  return (
    <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border-4 border-indigo-400">
      {/* Header Banner */}
      <div className="bg-indigo-600 p-8 text-white relative">
        <div className="absolute right-6 top-6 text-7xl opacity-15 select-none font-bold">STEAM</div>
        <h2 className="text-3xl font-black tracking-tight mb-2">💡 STEAM STUDENT HUB & LABS</h2>
        <p className="text-indigo-100 font-bold max-w-xl text-sm">
          Interactive science experiments, tech circuits, engineering gears, creative art design, and path math simulators!
        </p>
      </div>

      {/* Lab Nav Tabs */}
      <div className="flex flex-wrap border-b border-slate-100 bg-slate-50 p-2 gap-1.5">
        {[
          { id: "science", label: "Science Lab", icon: "🔬", color: "text-emerald-500 border-emerald-500 bg-emerald-50/50 hover:bg-emerald-50" },
          { id: "technology", label: "Technology Lab", icon: "💻", color: "text-purple-500 border-purple-500 bg-purple-50/50 hover:bg-purple-50" },
          { id: "engineering", label: "Engineering Lab", icon: "⚙️", color: "text-amber-500 border-amber-500 bg-amber-50/50 hover:bg-amber-50" },
          { id: "art", label: "Art Lab", icon: "🎨", color: "text-rose-500 border-rose-500 bg-rose-50/50 hover:bg-rose-50" },
          { id: "math", label: "Math Lab", icon: "📐", color: "text-sky-500 border-sky-500 bg-sky-50/50 hover:bg-sky-50" }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as LabTab)}
            className={`flex items-center gap-2 px-5 py-3 rounded-2xl font-black text-sm transition-all border-b-4 ${
              activeTab === tab.id
                ? `${tab.color} border-current shadow-md scale-105`
                : "border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-100"
            }`}
          >
            <span className="text-base">{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Main Lab Display */}
      <div className="p-8">
        {/* ==================== SCIENCE LAB ==================== */}
        {activeTab === "science" && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="flex flex-col md:flex-row gap-8">
              {/* Controls */}
              <div className="flex-1 space-y-6">
                <div className="p-6 bg-emerald-50 rounded-3xl border-2 border-emerald-100">
                  <h3 className="text-xl font-bold text-emerald-800 mb-2 flex items-center gap-1.5">
                    <span>🔬</span> Ultrasonic Range Sensor
                  </h3>
                  <p className="text-xs text-emerald-700 font-medium mb-4">
                    Robots bounce sound waves off objects to measure distance. Set the obstacle distance and look at how time of flight changes!
                  </p>

                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between font-bold text-slate-700 text-sm mb-1">
                        <span>Target Distance:</span>
                        <span className="text-emerald-600 bg-white px-2 py-0.5 rounded shadow-sm">{distance} cm</span>
                      </div>
                      <input
                        type="range"
                        min="2"
                        max="400"
                        value={distance}
                        onChange={(e) => setDistance(parseInt(e.target.value))}
                        className="w-full h-2 bg-emerald-200 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                      />
                    </div>

                    <button
                      onClick={() => {
                        setScienceTriggerWave(true);
                        setTimeout(() => setScienceTriggerWave(false), 1200);
                      }}
                      className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl shadow-lg shadow-emerald-200 transition-transform active:scale-95"
                    >
                      📡 PING ULTRASONIC WAVE
                    </button>
                  </div>
                </div>

                {/* Secret Mission */}
                <div className={`p-4 rounded-2xl border-2 transition-all ${
                  scienceChallengeSuccess 
                    ? "bg-green-100 border-green-300 text-green-800" 
                    : "bg-slate-50 border-slate-200 text-slate-600"
                }`}>
                  <p className="text-xs font-bold uppercase tracking-wider mb-1">🎯 Science Mission Challenge</p>
                  <p className="text-xs">
                    {scienceChallengeSuccess 
                      ? "Success! Distance of 150cm generates a return echo of exactly 8746 microseconds. You solved the challenge!" 
                      : "Adjust the distance to exactly 150cm to tune the sonar sensor array!"}
                  </p>
                </div>
              </div>

              {/* Visualization */}
              <div className="flex-1 bg-slate-900 rounded-3xl p-6 flex flex-col justify-between relative overflow-hidden min-h-[300px] text-white">
                <div className="flex justify-between items-start z-10">
                  <span className="text-xs font-mono text-emerald-400"># SONAR FREQUENCY: 40kHz</span>
                  <span className="bg-emerald-500/20 text-emerald-300 px-3 py-0.5 rounded-full text-[10px] font-bold">ACTIVE SCAN</span>
                </div>

                {/* Experimental Animation */}
                <div className="relative w-full h-32 flex items-center justify-between px-4 my-4">
                  {/* Emitter Robot */}
                  <div className="text-5xl z-10 relative">🤖</div>

                  {/* Sonar wave rings */}
                  <div className="absolute left-[60px] right-[60px] top-0 bottom-0 overflow-hidden flex items-center">
                    <div className="w-full relative h-16 flex items-center">
                      {scienceTriggerWave && (
                        <>
                          {/* Outgoing Sound Wave */}
                          <div className="absolute h-8 w-2 border-r-4 border-t-4 border-b-4 border-cyan-400 rounded-r-full animate-[ping_1.2s_ease-out_infinite] opacity-60"></div>
                          <div className="absolute h-12 w-3 border-r-4 border-t-4 border-b-4 border-cyan-400 rounded-r-full animate-[ping_1.2s_ease-out_infinite] [animation-delay:0.2s] opacity-50"></div>
                          <div className="absolute h-16 w-4 border-r-4 border-t-4 border-b-4 border-cyan-400 rounded-r-full animate-[ping_1.2s_ease-out_infinite] [animation-delay:0.4s] opacity-40"></div>
                          
                          {/* Echo bounce wave */}
                          <div className="absolute right-0 h-8 w-2 border-l-4 border-t-4 border-b-4 border-rose-400 rounded-l-full animate-[ping_1.2s_ease-out_infinite] [animation-delay:0.6s] opacity-60"></div>
                        </>
                      )}
                      
                      {/* Dotted static path */}
                      <div className="w-full border-t border-dashed border-emerald-500/30"></div>
                    </div>
                  </div>

                  {/* Obstacle Target */}
                  <div 
                    className="absolute bg-emerald-900 border-2 border-emerald-400 p-2 rounded-xl text-center w-16 text-xs transition-all duration-300"
                    style={{ left: `${60 + (distance / 400) * 160}px` }}
                  >
                    🧱
                    <div className="text-[8px] font-mono mt-1">{distance}cm</div>
                  </div>
                </div>

                {/* Scientific Maths Output */}
                <div className="bg-black/50 p-4 rounded-2xl font-mono text-xs text-emerald-300 border border-emerald-500/20 z-10 space-y-1">
                  <p className="text-white/60 font-bold uppercase tracking-wider mb-1 text-[10px]">Scientific Telemetry:</p>
                  <p>🔹 Sound Velocity (v) = 343 m/s = 0.0343 cm/μs</p>
                  <p>🔹 One-way distance (d) = {distance} cm (Total travel = {distance * 2} cm)</p>
                  <p className="text-emerald-200 font-bold text-sm mt-1">
                    👉 Echo Time (t) = (2 * {distance}) / 0.0343 = {echoTime.toLocaleString()} μs
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================== TECHNOLOGY LAB ==================== */}
        {activeTab === "technology" && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="flex flex-col md:flex-row gap-8">
              {/* Controls */}
              <div className="flex-1 space-y-6">
                <div className="p-6 bg-purple-50 rounded-3xl border-2 border-purple-100">
                  <h3 className="text-xl font-bold text-purple-800 mb-2 flex items-center gap-1.5">
                    <span>💻</span> Visual Logic Gates
                  </h3>
                  <p className="text-xs text-purple-700 font-medium mb-6">
                    A computer's brain processes 0s and 1s using logic gates. Click the input switches to change values, select a logic gate, and see the outcome!
                  </p>

                  <div className="space-y-6">
                    {/* Inputs */}
                    <div className="flex gap-4">
                      <button
                        onClick={() => setInputA(!inputA)}
                        className={`flex-1 py-4 px-3 rounded-2xl border-2 font-bold transition-all ${
                          inputA
                            ? "bg-purple-600 text-white border-purple-700 shadow-md"
                            : "bg-white text-slate-400 border-slate-200"
                        }`}
                      >
                        <p className="text-[10px] uppercase opacity-75">Switch Input A</p>
                        <p className="text-2xl mt-1">{inputA ? "🔋 1 (ON)" : "🔌 0 (OFF)"}</p>
                      </button>

                      <button
                        onClick={() => setInputB(!inputB)}
                        className={`flex-1 py-4 px-3 rounded-2xl border-2 font-bold transition-all ${
                          inputB
                            ? "bg-purple-600 text-white border-purple-700 shadow-md"
                            : "bg-white text-slate-400 border-slate-200"
                        }`}
                      >
                        <p className="text-[10px] uppercase opacity-75">Switch Input B</p>
                        <p className="text-2xl mt-1">{inputB ? "🔋 1 (ON)" : "🔌 0 (OFF)"}</p>
                      </button>
                    </div>

                    {/* Gate Select */}
                    <div>
                      <label className="block text-xs font-black text-purple-800 uppercase tracking-wider mb-2">Select Logic operator</label>
                      <div className="grid grid-cols-4 gap-2">
                        {["AND", "OR", "XOR", "NOT"].map((gate) => (
                          <button
                            key={gate}
                            onClick={() => setLogicGate(gate as any)}
                            className={`py-3 rounded-xl font-bold transition-all border ${
                              logicGate === gate
                                ? "bg-purple-800 text-white border-purple-900 shadow-md scale-105"
                                : "bg-white text-slate-600 border-slate-200 hover:bg-purple-50"
                            }`}
                          >
                            {gate}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-600">
                  <span className="font-bold text-purple-800 uppercase">Interactive Gate Rules:</span>
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    <li><strong className="text-slate-800">AND</strong>: Only outputs 1 if both inputs are 1.</li>
                    <li><strong className="text-slate-800">OR</strong>: Outputs 1 if at least one input is 1.</li>
                    <li><strong className="text-slate-800">XOR</strong>: Outputs 1 if inputs are different.</li>
                    <li><strong className="text-slate-800">NOT</strong>: Flips input A (reverses 1 to 0 and 0 to 1).</li>
                  </ul>
                </div>
              </div>

              {/* Graphic Wire Visualization */}
              <div className="flex-1 bg-slate-950 rounded-3xl p-6 flex flex-col justify-between min-h-[320px] text-white border-2 border-purple-800/40 relative">
                <span className="text-xs font-mono text-purple-400"># DIGITAL LOGIC SCHEMATIC</span>

                <div className="flex items-center justify-around my-6 w-full px-4 relative z-10">
                  {/* Input Nodes */}
                  <div className="flex flex-col gap-10">
                    <div className="flex items-center gap-3">
                      <span className={`w-4 h-4 rounded-full ${inputA ? "bg-purple-500 shadow-[0_0_12px_#a855f7]" : "bg-slate-800"}`} />
                      <div className="font-mono text-xs">A: <span className="font-bold">{inputA ? "1" : "0"}</span></div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`w-4 h-4 rounded-full ${inputB && logicGate !== "NOT" ? "bg-purple-500 shadow-[0_0_12px_#a855f7]" : "bg-slate-800"}`} />
                      <div className="font-mono text-xs">B: <span className="font-bold">{logicGate === "NOT" ? "N/A" : inputB ? "1" : "0"}</span></div>
                    </div>
                  </div>

                  {/* Visual Gate Box */}
                  <div className="bg-purple-900/40 border-2 border-purple-500 p-5 rounded-2xl text-center w-24 shadow-[0_0_20px_rgba(168,85,247,0.15)] relative">
                    <span className="text-2xl font-black block text-purple-200 tracking-wider">{logicGate}</span>
                    <span className="text-[10px] text-purple-300 block font-mono mt-1">GATE</span>
                  </div>

                  {/* Output Node */}
                  <div className="flex items-center gap-3">
                    <div className="font-mono text-xs text-right">OUT: <span className="font-bold text-purple-400">{gateOutput ? "1" : "0"}</span></div>
                    <span className={`w-4 h-4 rounded-full ${gateOutput ? "bg-green-500 shadow-[0_0_12px_#22c55e]" : "bg-slate-800"}`} />
                  </div>
                </div>

                {/* Final Interactive Action Result */}
                <div className="bg-black/55 p-4 rounded-2xl flex items-center justify-between border border-purple-500/20">
                  <div>
                    <p className="text-[10px] uppercase font-bold text-slate-400">Actuator Command</p>
                    <p className="text-sm font-bold text-white mt-0.5">
                      {gateOutput ? "🤖 Waving metallic arm! *Click*" : "💤 Idle state (No power signal)"}
                    </p>
                  </div>
                  <div className={`text-4xl ${gateOutput ? "animate-bounce" : "opacity-30"}`}>
                    🙋‍♂️
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================== ENGINEERING LAB ==================== */}
        {activeTab === "engineering" && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="flex flex-col md:flex-row gap-8">
              {/* Controls */}
              <div className="flex-grow space-y-6 md:w-1/2">
                <div className="p-6 bg-amber-50 rounded-3xl border-2 border-amber-100">
                  <h3 className="text-xl font-bold text-amber-800 mb-2 flex items-center gap-1.5">
                    <span>⚙️</span> Mechanical Gear Ratios
                  </h3>
                  <p className="text-xs text-amber-700 font-medium mb-4">
                    Gears transfer speed and power. Larger gears increase turning force (Torque) but slow down speed. Smaller gears increase speed but lose torque!
                  </p>

                  <div className="space-y-6">
                    {/* Teeth selection */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-black text-amber-800 uppercase tracking-wider mb-2">Driver Gear (Input)</label>
                        <select
                          value={driverTeeth}
                          onChange={(e) => setDriverTeeth(parseInt(e.target.value))}
                          className="w-full p-3 rounded-xl border border-amber-200 bg-white font-bold text-slate-700 outline-none focus:border-amber-500"
                        >
                          <option value="8">8 Teeth (Tiny)</option>
                          <option value="16">16 Teeth (Small)</option>
                          <option value="24">24 Teeth (Medium)</option>
                          <option value="32">32 Teeth (Large)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-black text-amber-800 uppercase tracking-wider mb-2">Driven Gear (Output)</label>
                        <select
                          value={drivenTeeth}
                          onChange={(e) => setDrivenTeeth(parseInt(e.target.value))}
                          className="w-full p-3 rounded-xl border border-amber-200 bg-white font-bold text-slate-700 outline-none focus:border-amber-500"
                        >
                          <option value="8">8 Teeth (Tiny)</option>
                          <option value="16">16 Teeth (Small)</option>
                          <option value="24">24 Teeth (Medium)</option>
                          <option value="32">32 Teeth (Large)</option>
                        </select>
                      </div>
                    </div>

                    <button
                      onClick={() => setGearIsSpinning(!gearIsSpinning)}
                      className={`w-full py-3 font-bold rounded-xl shadow-lg transition-transform active:scale-95 ${
                        gearIsSpinning
                          ? "bg-slate-700 text-white hover:bg-slate-800 shadow-slate-100"
                          : "bg-amber-500 text-white hover:bg-amber-600 shadow-amber-200"
                      }`}
                    >
                      {gearIsSpinning ? "⏸️ PAUSE MECHANICS" : "▶️ ROTATE MOTOR GEARS"}
                    </button>
                  </div>
                </div>

                {/* Physics Summary */}
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200">
                  <p className="text-xs font-bold text-amber-800 uppercase tracking-wider mb-2">⚙️ Mechanical Advantage Math:</p>
                  <div className="grid grid-cols-3 gap-2 text-center text-xs">
                    <div className="bg-white p-2.5 rounded-xl border border-slate-100">
                      <span className="text-[10px] text-slate-400 block uppercase">Gear Ratio</span>
                      <span className="font-extrabold text-sm text-slate-800">{gearRatio}:1</span>
                    </div>
                    <div className="bg-white p-2.5 rounded-xl border border-slate-100">
                      <span className="text-[10px] text-slate-400 block uppercase">Speed Factor</span>
                      <span className="font-extrabold text-sm text-amber-600">
                        {parseFloat(gearRatio) > 1 ? `⬇️ 1/${gearRatio}x` : parseFloat(gearRatio) < 1 ? `⬆️ ${(1/parseFloat(gearRatio)).toFixed(1)}x` : "1x (Equal)"}
                      </span>
                    </div>
                    <div className="bg-white p-2.5 rounded-xl border border-slate-100">
                      <span className="text-[10px] text-slate-400 block uppercase">Torque (Power)</span>
                      <span className="font-extrabold text-sm text-green-600">
                        {parseFloat(gearRatio) > 1 ? `⬆️ ${gearRatio}x` : parseFloat(gearRatio) < 1 ? `⬇️ ${gearRatio}x` : "1x (Equal)"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Visualization */}
              <div className="flex-grow bg-slate-900 rounded-3xl p-6 flex flex-col justify-between md:w-1/2 min-h-[300px] text-white relative overflow-hidden">
                <span className="text-xs font-mono text-amber-400"># MECHANICAL GEAR TRAIN SPEED: {gearIsSpinning ? "DRIVING" : "PAUSED"}</span>

                <div className="flex items-center justify-center gap-8 py-8 w-full">
                  {/* Driver Gear */}
                  <div className="flex flex-col items-center gap-2">
                    <span className="text-[10px] uppercase font-bold text-slate-400">Driver (Motor)</span>
                    <div 
                      className={`border-4 border-dashed border-amber-500 rounded-full flex items-center justify-center font-bold bg-amber-500/10 text-amber-400 transition-all ${
                        gearIsSpinning ? driverSpeedClass : ""
                      }`}
                      style={{
                        width: `${driverTeeth * 3.5 + 40}px`,
                        height: `${driverTeeth * 3.5 + 40}px`,
                      }}
                    >
                      ⚙️
                    </div>
                    <span className="text-xs font-mono font-bold mt-1">{driverTeeth}T</span>
                  </div>

                  {/* Driven Gear */}
                  <div className="flex flex-col items-center gap-2">
                    <span className="text-[10px] uppercase font-bold text-slate-400">Driven (Axle)</span>
                    <div 
                      className="border-4 border-dashed border-cyan-400 rounded-full flex items-center justify-center font-bold bg-cyan-500/10 text-cyan-400"
                      style={{
                        width: `${drivenTeeth * 3.5 + 40}px`,
                        height: `${drivenTeeth * 3.5 + 40}px`,
                        animation: gearIsSpinning ? `spin ${drivenRotationTime}s linear infinite reverse` : "none"
                      }}
                    >
                      ⚙️
                    </div>
                    <span className="text-xs font-mono font-bold mt-1">{drivenTeeth}T</span>
                  </div>
                </div>

                <div className="bg-black/40 p-3 rounded-xl border border-amber-500/20 text-center text-xs text-amber-200">
                  {parseFloat(gearRatio) > 1 
                    ? "💪 Mechanical Advantage! High Torque configuration. Ideal for climbing steep ramps or lifting objects!"
                    : parseFloat(gearRatio) < 1 
                      ? "⚡ High Speed configuration! Speed increases. Ideal for racing and fast movements!" 
                      : "⚖️ 1:1 Speed/Power balance setup."}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================== ART LAB ==================== */}
        {activeTab === "art" && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="flex flex-col md:flex-row gap-8">
              {/* Controls */}
              <div className="flex-1 space-y-6">
                <div className="p-6 bg-rose-50 rounded-3xl border-2 border-rose-100">
                  <h3 className="text-xl font-bold text-rose-800 mb-2 flex items-center gap-1.5">
                    <span>🎨</span> Creative Robot Customizer
                  </h3>
                  <p className="text-xs text-rose-700 font-medium mb-6">
                    Design your robot's personality and aesthetics! Mix color sliders, choose face screen expressions, and apply body shell decals.
                  </p>

                  <div className="space-y-4">
                    {/* RGB Sliders */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Chassis Shell Paint (RGB Light Mix)</label>
                      <div className="space-y-2">
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-mono font-bold w-4 text-red-500">R</span>
                          <input 
                            type="range" min="0" max="255" value={colorR} 
                            onChange={(e) => { setColorR(parseInt(e.target.value)); setArtSaved(false); }}
                            className="flex-grow h-1.5 bg-red-100 appearance-none cursor-pointer accent-red-500 rounded-lg"
                          />
                          <span className="text-xs font-mono text-slate-500 w-8 text-right">{colorR}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-mono font-bold w-4 text-green-500">G</span>
                          <input 
                            type="range" min="0" max="255" value={colorG} 
                            onChange={(e) => { setColorG(parseInt(e.target.value)); setArtSaved(false); }}
                            className="flex-grow h-1.5 bg-green-100 appearance-none cursor-pointer accent-green-500 rounded-lg"
                          />
                          <span className="text-xs font-mono text-slate-500 w-8 text-right">{colorG}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-mono font-bold w-4 text-blue-500">B</span>
                          <input 
                            type="range" min="0" max="255" value={colorB} 
                            onChange={(e) => { setColorB(parseInt(e.target.value)); setArtSaved(false); }}
                            className="flex-grow h-1.5 bg-blue-100 appearance-none cursor-pointer accent-blue-500 rounded-lg"
                          />
                          <span className="text-xs font-mono text-slate-500 w-8 text-right">{colorB}</span>
                        </div>
                      </div>
                    </div>

                    {/* Face Expressions */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">Face LED Screen</label>
                      <div className="grid grid-cols-3 gap-1.5">
                        {["Happy", "Wink", "Matrix", "Glow", "Shocked", "Sleepy"].map((exp) => (
                          <button
                            key={exp}
                            onClick={() => { setFaceExpression(exp); setArtSaved(false); }}
                            className={`p-2 rounded-xl text-xs font-bold border transition-all ${
                              faceExpression === exp
                                ? "bg-rose-500 text-white border-rose-600 shadow-sm"
                                : "bg-white text-slate-600 border-slate-200 hover:bg-rose-50"
                            }`}
                          >
                            {exp}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Body Shape & Style */}
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Body Chassis Type</label>
                        <select
                          value={bodyType}
                          onChange={(e) => { setBodyType(e.target.value); setArtSaved(false); }}
                          className="w-full p-2.5 rounded-xl border border-slate-200 bg-white font-bold text-xs text-slate-600"
                        >
                          <option value="Sleek">Sleek Android 🤖</option>
                          <option value="Rugged">Rugged Crawler 🚜</option>
                          <option value="Hover">Quadcopter Drone 🛸</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Decal Graphic</label>
                        <select
                          value={decal}
                          onChange={(e) => { setDecal(e.target.value); setArtSaved(false); }}
                          className="w-full p-2.5 rounded-xl border border-slate-200 bg-white font-bold text-xs text-slate-600"
                        >
                          <option value="Lightning">Lightning Bolt ⚡</option>
                          <option value="Star">Galaxy Star ⭐</option>
                          <option value="Flame">Flame Trails 🔥</option>
                          <option value="None">None</option>
                        </select>
                      </div>
                    </div>

                    <button
                      onClick={saveArtCustomizer}
                      className="w-full mt-2 py-3 bg-rose-500 hover:bg-rose-600 text-white font-black rounded-xl shadow-lg shadow-rose-200 transition-all active:scale-95"
                    >
                      {artSaved ? "✨ STYLED DECAL SAVED!" : "🎨 SAVE DESIGN & UNLOCK BADGE"}
                    </button>
                  </div>
                </div>
              </div>

              {/* Render Canvas */}
              <div className="flex-1 bg-slate-900 rounded-3xl p-6 flex flex-col justify-between items-center text-white min-h-[320px] relative overflow-hidden border-2 border-rose-800/20">
                <div className="w-full flex justify-between z-10">
                  <span className="text-xs font-mono text-rose-400"># COLOR HEX CODE: {mixedHexColor}</span>
                  <span className="bg-rose-500/20 text-rose-300 px-3 py-0.5 rounded-full text-[10px] font-bold">3D PREVIEW</span>
                </div>

                {/* Simulated Custom Robot Render */}
                <div className="relative flex flex-col items-center justify-center my-6 group/art">
                  {/* Floating effect based on hover */}
                  <div 
                    className="w-36 h-36 rounded-[2rem] border-4 border-white shadow-2xl relative flex flex-col items-center justify-center transition-all duration-300 hover:scale-105 hover:-translate-y-2"
                    style={{ 
                      backgroundColor: `rgb(${colorR}, ${colorG}, ${colorB})`,
                      borderRadius: bodyType === "Sleek" ? "2.5rem" : bodyType === "Rugged" ? "1rem" : "50%",
                    }}
                  >
                    {/* Face screen */}
                    <div className="w-[80%] h-[35%] bg-slate-950 rounded-xl flex items-center justify-center border-2 border-white/20 mt-2">
                      <span className="text-emerald-400 text-xl font-black font-mono animate-pulse">
                        {faceExpression === "Happy" && "👁️‿👁️"}
                        {faceExpression === "Wink" && "👁️⏏️"}
                        {faceExpression === "Matrix" && "0110"}
                        {faceExpression === "Glow" && "★‿★"}
                        {faceExpression === "Shocked" && "⊙.⊙"}
                        {faceExpression === "Sleepy" && "=_="}
                      </span>
                    </div>

                    {/* Decal badge on chest */}
                    {decal !== "None" && (
                      <div className="absolute bottom-4 bg-white/25 backdrop-blur-md px-2 py-0.5 rounded-full border border-white/25 text-sm">
                        {decal === "Lightning" && "⚡"}
                        {decal === "Star" && "⭐"}
                        {decal === "Flame" && "🔥"}
                      </div>
                    )}
                  </div>

                  {/* Body bottom accessories based on type */}
                  {bodyType === "Rugged" && (
                    <div className="flex gap-4 mt-2 font-bold text-slate-400">⚙️ ⚙️ ⚙️ Tracks</div>
                  )}
                  {bodyType === "Hover" && (
                    <div className="w-44 h-1 border-b-2 border-white/30 relative mt-1">
                      <div className="absolute -left-1 -top-1 animate-spin">🛸</div>
                      <div className="absolute -right-1 -top-1 animate-spin">🛸</div>
                    </div>
                  )}
                </div>

                <div className="text-slate-400 text-[10px] font-mono w-full text-center">
                  Paint coordinates: R:{colorR} G:{colorG} B:{colorB} | Type: {bodyType}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================== MATH LAB ==================== */}
        {activeTab === "math" && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Controls */}
              <div className="flex-1 space-y-6">
                <div className="p-6 bg-sky-50 rounded-3xl border-2 border-sky-100">
                  <h3 className="text-xl font-bold text-sky-800 mb-2 flex items-center gap-1.5">
                    <span>📐</span> Coordinate Path Coding
                  </h3>
                  <p className="text-xs text-sky-700 font-medium mb-4">
                    Program the robot's mathematical path on a grid coordinates system! Add navigation instructions to move from <strong className="text-slate-800">(0, 0)</strong> to the power battery at <strong className="text-slate-800">({targetPos.x}, {targetPos.y})</strong>.
                  </p>

                  <div className="space-y-4">
                    {/* Command sequence actions */}
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          if (mathSequence.length < 8 && mathStatus === "idle") {
                            setMathSequence([...mathSequence, "Forward"]);
                          }
                        }}
                        disabled={mathStatus !== "idle" || mathSequence.length >= 8}
                        className="flex-1 py-2 px-3 bg-white border-2 border-sky-200 hover:bg-sky-50 text-slate-700 font-bold rounded-xl text-xs disabled:opacity-30 transition-transform active:scale-95"
                      >
                        ⬆️ Forward
                      </button>
                      <button
                        onClick={() => {
                          if (mathSequence.length < 8 && mathStatus === "idle") {
                            setMathSequence([...mathSequence, "Left"]);
                          }
                        }}
                        disabled={mathStatus !== "idle" || mathSequence.length >= 8}
                        className="flex-1 py-2 px-3 bg-white border-2 border-sky-200 hover:bg-sky-50 text-slate-700 font-bold rounded-xl text-xs disabled:opacity-30 transition-transform active:scale-95"
                      >
                        ↩️ Turn Left
                      </button>
                      <button
                        onClick={() => {
                          if (mathSequence.length < 8 && mathStatus === "idle") {
                            setMathSequence([...mathSequence, "Right"]);
                          }
                        }}
                        disabled={mathStatus !== "idle" || mathSequence.length >= 8}
                        className="flex-1 py-2 px-3 bg-white border-2 border-sky-200 hover:bg-sky-50 text-slate-700 font-bold rounded-xl text-xs disabled:opacity-30 transition-transform active:scale-95"
                      >
                        ↪️ Turn Right
                      </button>
                    </div>

                    {/* Instruction list code stack */}
                    <div className="bg-white rounded-2xl p-4 min-h-[90px] border border-sky-100">
                      <p className="text-[10px] text-slate-400 font-black uppercase mb-2">Program stack (Max 8):</p>
                      {mathSequence.length === 0 ? (
                        <p className="text-slate-400 text-xs italic">Stack empty. Click commands above to add moves.</p>
                      ) : (
                        <div className="flex flex-wrap gap-1.5">
                          {mathSequence.map((cmd, i) => (
                            <span 
                              key={i} 
                              className={`px-2 py-1 rounded-lg text-xs font-mono font-bold ${
                                currentStepIndex === i 
                                  ? "bg-amber-500 text-white shadow-sm scale-105" 
                                  : "bg-sky-100 text-sky-700"
                              }`}
                            >
                              {i+1}: {cmd === "Forward" ? "FORWARD" : cmd === "Left" ? "L-TURN" : "R-TURN"}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3">
                      <button
                        onClick={clearMath}
                        className="px-4 py-2.5 bg-slate-200 text-slate-600 hover:bg-slate-300 font-bold rounded-xl text-xs transition-colors"
                      >
                        🧹 CLEAR STACK
                      </button>

                      <button
                        onClick={runMathSim}
                        disabled={mathStatus !== "idle" || mathSequence.length === 0}
                        className="flex-grow py-2.5 bg-sky-500 hover:bg-sky-600 text-white font-black rounded-xl text-xs disabled:opacity-40 shadow-lg shadow-sky-200 transition-transform active:scale-95"
                      >
                        ⚡ RUN NAV CODE ➔
                      </button>
                    </div>
                  </div>
                </div>

                {/* Simulation Logs status */}
                <div className={`p-4 rounded-xl border font-bold text-xs ${
                  mathStatus === "success" 
                    ? "bg-green-100 border-green-300 text-green-800" 
                    : mathStatus === "crashed" 
                      ? "bg-red-100 border-red-300 text-red-800 animate-shake" 
                      : "bg-slate-50 border-slate-200 text-slate-600"
                }`}>
                  {mathStatus === "idle" && "📋 Ready to run path calculation telemetry."}
                  {mathStatus === "running" && "📡 Computing grid coordinates step-by-step..."}
                  {mathStatus === "success" && "🎉 Success! The robot navigated to target battery (3, 2). Grid unlocked!"}
                  {mathStatus === "crashed" && "💥 CRASH! Robot went out of grid boundaries. Adjust coordinate directions!"}
                </div>
              </div>

              {/* Grid Canvas */}
              <div className="bg-slate-950 p-6 rounded-3xl md:min-w-[340px] flex flex-col justify-between text-white border-2 border-sky-900/30">
                <div className="flex justify-between font-mono text-[10px] text-sky-400 mb-4">
                  <span># GRID RESOLUTION: 5 x 5</span>
                  <span>X, Y Coordinate Plane</span>
                </div>

                {/* Grid Visual */}
                <div className="grid grid-cols-5 gap-1.5 w-full aspect-square bg-slate-900/50 p-3 rounded-2xl border border-sky-900/40 relative">
                  {/* Generate 5x5 grid cells from bottom-left up */}
                  {Array.from({ length: 25 }).map((_, idx) => {
                    const gridY = 4 - Math.floor(idx / 5);
                    const gridX = idx % 5;
                    const isRobot = robotPos.x === gridX && robotPos.y === gridY;
                    const isTarget = targetPos.x === gridX && targetPos.y === gridY;

                    return (
                      <div 
                        key={idx}
                        className={`aspect-square rounded-lg flex flex-col items-center justify-center text-[9px] relative font-mono transition-all border ${
                          isRobot
                            ? "bg-sky-500/35 border-sky-400 text-white shadow-[0_0_10px_rgba(56,189,248,0.25)]"
                            : isTarget
                              ? "bg-emerald-500/20 border-emerald-400 text-emerald-400"
                              : "bg-slate-900/40 border-slate-800/80 text-slate-600 hover:border-slate-800"
                        }`}
                      >
                        <span className="opacity-30 absolute bottom-0.5 right-1">{gridX},{gridY}</span>
                        {isRobot && (
                          <div className="text-xl font-bold flex flex-col items-center">
                            <span>🤖</span>
                            <span className="text-[7px] text-sky-200 mt-0.5">{getDirSymbol(robotPos.dir)}</span>
                          </div>
                        )}
                        {isTarget && !isRobot && (
                          <div className="text-2xl animate-pulse">🔋</div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-4 font-mono text-[10px] text-center text-sky-300 bg-sky-900/10 p-2 rounded border border-sky-900/20">
                  Current Coordinates: ({robotPos.x}, {robotPos.y}) | Facing: {robotPos.dir}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Decorative footer quote */}
      <div className="bg-slate-50 border-t border-slate-100 p-4 text-center text-xs text-slate-400 italic font-medium">
        "STEAM stands for Science, Technology, Engineering, Art, and Math. Robotics is the ultimate intersection of all five!"
      </div>
    </div>
  );
}
