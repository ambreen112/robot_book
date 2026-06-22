import Link from "next/link";
import { chapters } from "@/data/chapters";
import Image from "next/image";
import RobotBuilder from "@/components/RobotBuilder";
import ProfileSetup from "@/components/ProfileSetup";
import SteamLabs from "@/components/SteamLabs";

export default function Home() {
  // STEAM Disciplines Definition
  const steamTracks = [
    {
      name: "Science Track",
      discipline: "Science",
      description: "Explore biomimicry, deep seas, sensors, and space rovers!",
      color: "from-emerald-400 to-emerald-600 border-emerald-300 shadow-emerald-100 text-emerald-950",
      bgBadge: "bg-emerald-100 text-emerald-700",
      icon: "🔬",
      ids: ["biomimicry-nature-robots", "robot-senses-superpowers", "space-explorers", "underwater-robots", "future-of-robots"]
    },
    {
      name: "Technology Track",
      discipline: "Technology",
      description: "Master algorithms, robot thinking logic, swarms, and programming!",
      color: "from-purple-500 to-indigo-600 border-purple-300 shadow-purple-100 text-purple-950",
      bgBadge: "bg-purple-100 text-purple-700",
      icon: "💻",
      ids: ["introduction-to-robots", "how-robots-think", "robots-and-coding", "robots-in-real-life", "robot-teamwork-swarm"]
    },
    {
      name: "Engineering Track",
      discipline: "Engineering",
      description: "Build physical bodies, design actuators, and assemble mechanical gears!",
      color: "from-amber-400 to-orange-600 border-amber-300 shadow-amber-100 text-amber-950",
      bgBadge: "bg-amber-100 text-amber-700",
      icon: "⚙️",
      ids: ["parts-of-a-robot", "how-robots-move", "build-your-own-robot", "history-of-robots"]
    },
    {
      name: "Art Track",
      discipline: "Art",
      description: "Design robot aesthetics, industrial shapes, color mixing, and personalities!",
      color: "from-rose-400 to-pink-600 border-rose-300 shadow-rose-100 text-rose-950",
      bgBadge: "bg-rose-100 text-rose-700",
      icon: "🎨",
      ids: ["robot-aesthetics-and-art"]
    },
    {
      name: "Mathematics Track",
      discipline: "Math",
      description: "Solve logic gates, map coordinate planes, and calculate degrees & angles!",
      color: "from-sky-400 to-blue-600 border-sky-300 shadow-sky-100 text-sky-950",
      bgBadge: "bg-sky-100 text-sky-700",
      icon: "📐",
      ids: ["logic-lab-challenge", "robot-math-navigation"]
    }
  ];

  return (
    <div className="flex flex-col gap-12 pb-20">
      {/* Book Cover */}
      <section className="w-full bg-gradient-to-br from-indigo-700 via-indigo-600 to-purple-800 rounded-[3rem] overflow-hidden shadow-2xl relative border-4 border-white">
        <div className="relative w-full h-[320px]">
          <Image 
            src="/images/cover.svg" 
            alt="Robotics for Kids Cover" 
            fill 
            className="object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent flex flex-col items-center justify-center p-8 text-center text-white">
            <span className="bg-orange-500 text-white font-extrabold uppercase tracking-widest text-xs px-4 py-1.5 rounded-full shadow-md mb-4 border border-orange-400">
              🛠️ STEAM Curriculum Active
            </span>
            <h1 className="text-4xl md:text-6xl font-black mb-3 tracking-tighter drop-shadow-xl uppercase">
              STEAM Robotics Academy
            </h1>
            <p className="text-lg md:text-xl font-bold opacity-90 drop-shadow-lg tracking-widest max-w-xl text-indigo-100">
              Interactive Field Guide for Young Scientists, Tech Coders, Engineers, Designers, & Mathematicians
            </p>
          </div>
        </div>
      </section>

      {/* Profile Section & Custom Robot side-by-side */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        <div className="md:col-span-7">
          <ProfileSetup />
        </div>
        <div className="md:col-span-5">
          <RobotBuilder />
        </div>
      </section>

      {/* STEAM Labs Section */}
      <section className="w-full">
        <div className="text-center mb-6">
          <span className="text-sm font-black text-indigo-600 bg-indigo-50 px-4 py-1.5 rounded-full uppercase tracking-widest">
            Experiment Station
          </span>
          <h2 className="text-3xl font-black text-slate-800 mt-2">🔬 INTERACTIVE STEAM LABS</h2>
          <p className="text-slate-500 font-bold mt-1 text-sm">
            Put theory into practice! Slide, click, mix, and program across the 5 domains of robotics.
          </p>
        </div>
        <SteamLabs />
      </section>

      {/* STEAM Roadmaps Section */}
      <section className="w-full space-y-10">
        <div className="text-center">
          <span className="text-sm font-black text-orange-600 bg-orange-50 px-4 py-1.5 rounded-full uppercase tracking-widest">
            Curriculum Map
          </span>
          <h2 className="text-3xl font-black text-slate-800 mt-2">🗺️ ROBOTICS ROADMAPS</h2>
          <p className="text-slate-500 font-bold mt-1 text-sm">
            Complete the chapters in each track to earn specialty badges and unlock new components!
          </p>
        </div>
        
        <div className="grid grid-cols-1 gap-8">
          {steamTracks.map((track) => (
            <div 
              key={track.name} 
              className={`p-8 rounded-[2.5rem] bg-gradient-to-br ${track.color} shadow-xl relative overflow-hidden border-2 border-white/25 group transition-all`}
            >
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                {/* Header info */}
                <div className="lg:col-span-4 space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="text-4xl bg-white/20 p-2 rounded-2xl backdrop-blur-md">{track.icon}</span>
                    <div>
                      <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full ${track.bgBadge}`}>
                        {track.discipline}
                      </span>
                      <h3 className="text-2xl font-black text-slate-900 leading-tight mt-1">{track.name}</h3>
                    </div>
                  </div>
                  <p className="text-slate-800/90 text-sm font-bold leading-snug">
                    {track.description}
                  </p>
                </div>

                {/* Chapter list */}
                <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {track.ids.map((id) => {
                    const chapter = chapters.find(c => c.id === id);
                    if (!chapter) return null;
                    return (
                      <Link
                        key={chapter.id}
                        href={`/chapters/${chapter.id}`}
                        className="bg-white/90 hover:bg-white p-4 rounded-2xl flex items-center justify-between group/link transition-all border border-slate-200/50 shadow-sm text-slate-800"
                      >
                        <div className="flex flex-col flex-1 mr-3 min-w-0">
                          <span className="text-[9px] font-black uppercase tracking-wider text-indigo-600 mb-0.5">
                            Chapter {chapters.indexOf(chapter) + 1}
                          </span>
                          <span className="font-extrabold text-sm leading-tight text-slate-900 truncate">
                            {chapter.title}
                          </span>
                          <span className="text-[10px] text-slate-500 font-medium truncate mt-0.5">
                            {chapter.description}
                          </span>
                        </div>
                        <span className="w-8 h-8 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-sm transform group-hover/link:translate-x-1 group-hover/link:bg-indigo-600 group-hover/link:text-white transition-all">
                          ➔
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
              
              {/* Decorative BG element */}
              <div className="absolute -bottom-6 -right-6 text-[10rem] opacity-5 rotate-12 group-hover:rotate-0 transition-all duration-500 pointer-events-none select-none">
                {track.icon}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
