"use client";

import { useState, useEffect } from "react";

export default function ProfileSetup() {
  const [name, setName] = useState("");
  const [specialty, setSpecialty] = useState("Space Engineer");
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("robot-engineer-profile");
    if (saved) {
      const profile = JSON.parse(saved);
      setName(profile.name);
      setSpecialty(profile.specialty);
      setIsSaved(true);
    }
  }, []);

  const saveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    
    const profile = { name, specialty };
    localStorage.setItem("robot-engineer-profile", JSON.stringify(profile));
    setIsSaved(true);
    window.dispatchEvent(new Event("profile-updated"));
  };

  if (isSaved) {
    return (
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-3xl p-6 text-white shadow-lg flex items-center justify-between">
        <div>
          <p className="text-indigo-100 text-sm font-bold uppercase tracking-wider">Active Mission Agent</p>
          <h3 className="text-2xl font-black italic">Agent {name}</h3>
          <p className="bg-white/20 inline-block px-3 py-1 rounded-full text-xs mt-2 font-bold backdrop-blur-sm">
            Expert {specialty}
          </p>
        </div>
        <button 
          onClick={() => setIsSaved(false)}
          className="text-xs bg-white/10 hover:bg-white/20 p-2 rounded-xl transition-colors"
        >
          Edit Profile
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl p-8 shadow-xl border-4 border-indigo-500 animate-in fade-in zoom-in duration-500">
      <h3 className="text-2xl font-black text-slate-800 mb-2">Create Your Engineer ID 🆔</h3>
      <p className="text-slate-500 mb-6">Welcome, Agent! Tell us who you are to start your mission.</p>
      
      <form onSubmit={saveProfile} className="space-y-4">
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-1">Your Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Agent Spark..."
            className="w-full p-3 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-indigo-500 focus:outline-none font-bold"
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-1">Choose STEAM Specialty</label>
          <div className="flex flex-wrap gap-2">
            {[
              { role: "Science Explorer", icon: "🔬" },
              { role: "Tech Coder", icon: "💻" },
              { role: "Engineering Builder", icon: "⚙️" },
              { role: "Art Designer", icon: "🎨" },
              { role: "Math Navigator", icon: "📐" }
            ].map((item) => (
              <button
                key={item.role}
                type="button"
                onClick={() => setSpecialty(item.role)}
                className={`p-2.5 px-4 rounded-xl text-xs font-bold transition-all border-2 flex items-center gap-1.5 ${
                  specialty === item.role 
                    ? "bg-indigo-500 border-indigo-500 text-white shadow-md scale-105" 
                    : "bg-slate-50 border-slate-100 text-slate-600 hover:border-indigo-200 hover:bg-indigo-50/20"
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.role}</span>
              </button>
            ))}
          </div>
        </div>
        
        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black text-lg hover:bg-indigo-700 shadow-lg shadow-indigo-200 active:scale-95 transition-all"
        >
          GENERATE ID ➔
        </button>
      </form>
    </div>
  );
}
