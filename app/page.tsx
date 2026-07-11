import { HeroSlideshow } from '@/components/hero-slideshow';
import { MemoryCard } from '@/components/memory-card';
import { latestMemories, memories } from '@/data/memories';

export default function HomePage() {
  return (
    <>
      <HeroSlideshow memories={memories} />

      <section id="latest-memories" className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-white/50">Latest Memories</p>
            <h2 className="mt-2 text-3xl font-semibold text-white">The newest chapters in our collection.</h2>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {latestMemories.map((memory) => (
            <MemoryCard key={memory.slug} memory={memory} />
          ))}
        </div>
      </section>
    </>
  );
}
