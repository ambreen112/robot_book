import Link from "next/link";
import { chapters } from "@/data/chapters";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      {/* Book Cover Section */}
      <section className="w-full bg-gradient-to-br from-indigo-600 to-purple-700 rounded-3xl overflow-hidden mb-12 shadow-2xl transform hover:scale-[1.01] transition-transform">
        <div className="relative w-full h-[400px]">
          <Image 
            src="/images/cover.svg" 
            alt="Robotics for Kids Cover" 
            fill 
            className="object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/80 to-transparent flex flex-col items-center justify-end p-12 text-center text-white">
            <h1 className="text-6xl font-extrabold mb-4 tracking-tight drop-shadow-lg">Robotics for Kids</h1>
            <p className="text-2xl font-medium opacity-90 drop-shadow-md">A Journey into the Future!</p>
          </div>
        </div>
      </section>

      {/* Chapters Grid */}
      <div className="w-full space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold text-slate-800">Table of Contents</h2>
          <span className="px-4 py-1 bg-orange-100 text-orange-700 rounded-full font-bold text-sm">
            {chapters.length} Chapters
          </span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          {chapters.map((chapter, index) => (
            <Link
              key={chapter.id}
              href={`/chapters/${chapter.id}`}
              className="group p-6 bg-white rounded-2xl border-b-4 border-orange-400 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all flex items-center space-x-4"
            >
              <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center text-2xl font-bold text-orange-600 group-hover:bg-orange-500 group-hover:text-white transition-all transform group-hover:rotate-6">
                {index + 1}
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">{chapter.title}</h3>
                <p className="text-slate-500 line-clamp-1 text-sm">{chapter.description}</p>
              </div>
              <div className="text-slate-300 group-hover:text-orange-400 transition-colors text-2xl">→</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
