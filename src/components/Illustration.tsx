"use client";

import { useState } from "react";
import Image from "next/image";

interface IllustrationProps {
  id: string;
  description: string;
}

export default function Illustration({ id, description }: IllustrationProps) {
  const [hasError, setHasError] = useState(false);
  const imagePath = `/images/${id}.svg`;

  return (
    <div className="w-full aspect-video bg-slate-100 rounded-3xl overflow-hidden border-4 border-white shadow-inner relative group">
      {!hasError ? (
        <Image
          src={imagePath}
          alt={description}
          fill
          priority
          className="object-cover transition-opacity duration-500"
          onError={() => setHasError(true)}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-indigo-50 to-sky-100">
          <div className="mb-6 relative">
            <div className="text-8xl animate-bounce">🎨</div>
            <div className="absolute -bottom-2 -right-2 bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg">
              Asset Missing
            </div>
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-2">Illustration not found</h3>
          <p className="text-slate-600 italic max-w-md">
            "{description}"
          </p>
        </div>
      )}
    </div>
  );
}
