import { loveLetter } from '@/data/loveLetter';

export default function LoveLetterPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col justify-center px-6 py-20 sm:px-8 lg:px-10">
      <div className="rounded-[28px] border border-white/10 bg-[#111111] p-8 shadow-[0_24px_80px_rgba(0,0,0,0.45)] sm:p-12">
        <p className="text-sm uppercase tracking-[0.35em] text-white/50">Love Letter</p>
        <h1 className="mt-3 text-5xl font-semibold text-white sm:text-6xl">{loveLetter.title}</h1>
        <div className="mt-8 space-y-6 text-xl leading-9 text-white/75">
          {loveLetter.content.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </main>
  );
}
