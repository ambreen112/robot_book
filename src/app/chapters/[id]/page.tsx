import { notFound } from "next/navigation";
import { chapters } from "@/data/chapters";
import Quiz from "@/components/Quiz";
import Illustration from "@/components/Illustration";
import BuildActivity from "@/components/BuildActivity";
import ReasoningAgent from "@/components/ReasoningAgent";
import Link from "next/link";

interface ChapterPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return chapters.map((chapter) => ({
    id: chapter.id,
  }));
}

export default async function ChapterPage({ params }: ChapterPageProps) {
  const { id } = await params;
  const chapter = chapters.find((c) => c.id === id);

  if (!chapter) {
    notFound();
  }

  const currentIndex = chapters.findIndex((c) => c.id === id);
  const nextChapter = chapters[currentIndex + 1];
  const prevChapter = chapters[currentIndex - 1];

  return (
    <div className="max-w-3xl mx-auto">
      <Link
        href="/"
        className="text-indigo-600 font-medium hover:underline mb-6 inline-block"
      >
        ← Back to Table of Contents
      </Link>

      <article className="bg-white rounded-3xl p-8 md:p-12 shadow-xl mb-12 border-b-8 border-indigo-100">
        <span className="inline-block px-4 py-1 bg-indigo-100 text-indigo-700 rounded-full font-bold text-sm mb-4">
          CHAPTER {currentIndex + 1}
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-8 tracking-tight">
          {chapter.title}
        </h1>

        <div className="mb-10">
          <Illustration id={chapter.id} description={chapter.imageDescription} />
        </div>

        <div className="prose prose-lg prose-indigo max-w-none text-slate-700 leading-relaxed mb-12">
          {chapter.content.map((paragraph, index) => (
            <p key={index} className={index === 0 ? "text-xl md:text-2xl font-medium text-slate-800 mb-6" : "mb-4"}>
              {paragraph}
            </p>
          ))}
        </div>

        {/* Special Activity for Chapter 7 */}
        {id === "build-your-own-robot" && <BuildActivity />}
        
        {/* Special Activity for How Robots Think */}
        {id === "how-robots-think" && <ReasoningAgent />}

        <Quiz 
          question={chapter.quiz.question} 
          options={chapter.quiz.options} 
          answer={chapter.quiz.answer} 
        />
      </article>

      {/* Navigation Buttons */}
      <div className="flex justify-between items-center gap-4">
        {prevChapter ? (
          <Link
            href={`/chapters/${prevChapter.id}`}
            className="flex-1 p-4 bg-white rounded-2xl border-2 border-slate-200 text-center hover:border-indigo-400 transition-colors"
          >
            <p className="text-sm text-slate-500 font-bold uppercase tracking-wider">Previous</p>
            <p className="font-bold text-slate-800 truncate">{prevChapter.title}</p>
          </Link>
        ) : <div className="flex-1" />}

        {nextChapter ? (
          <Link
            href={`/chapters/${nextChapter.id}`}
            className="flex-1 p-4 bg-indigo-600 rounded-2xl text-center hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
          >
            <p className="text-sm text-white/70 font-bold uppercase tracking-wider">Next</p>
            <p className="font-bold text-white truncate">{nextChapter.title}</p>
          </Link>
        ) : (
          <Link
            href="/"
            className="flex-1 p-4 bg-green-600 rounded-2xl text-center hover:bg-green-700 transition-colors shadow-lg shadow-green-200"
          >
            <p className="text-sm text-white/70 font-bold uppercase tracking-wider">Finished!</p>
            <p className="font-bold text-white truncate">Back to Start</p>
          </Link>
        )}
      </div>
    </div>
  );
}
