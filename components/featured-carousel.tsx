'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { MemoryItem } from '@/data/memories';

export function FeaturedCarousel({ memories }: { memories: MemoryItem[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const dragStartX = useRef<number | null>(null);

  const scrollToIndex = (index: number) => {
    const wrappedIndex = (index + memories.length) % memories.length;
    setActiveIndex(wrappedIndex);
    const card = trackRef.current?.children[wrappedIndex] as HTMLElement | undefined;
    card?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        scrollToIndex(activeIndex + 1);
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        scrollToIndex(activeIndex - 1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, memories.length]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-white/50">Story Moments</p>
          <h2 className="mt-2 text-3xl font-semibold text-white">A cinematic view of our favorite chapters.</h2>
        </div>
        <div className="hidden gap-3 sm:flex">
          <button
            type="button"
            onClick={() => scrollToIndex(activeIndex - 1)}
            className="rounded-full border border-white/10 p-3 text-white/75 transition hover:border-white/25 hover:text-white"
            aria-label="Previous memory"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={() => scrollToIndex(activeIndex + 1)}
            className="rounded-full border border-white/10 p-3 text-white/75 transition hover:border-white/25 hover:text-white"
            aria-label="Next memory"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="flex gap-5 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory"
        style={{ paddingBottom: 24 }}
        onPointerDown={(event) => {
          dragStartX.current = event.clientX;
        }}
        onPointerUp={(event) => {
          if (dragStartX.current === null) return;
          const delta = event.clientX - dragStartX.current;
          if (delta > 70) scrollToIndex(activeIndex - 1);
          if (delta < -70) scrollToIndex(activeIndex + 1);
          dragStartX.current = null;
        }}
      >
        {memories.map((memory, index) => (
          <Link
            key={memory.slug}
            href={`/memories/${memory.slug}`}
            className="group min-w-[100%] snap-center sm:min-w-[calc(50%-1.25rem)] xl:min-w-[calc(33.333%-1.25rem)]"
            onClick={() => setActiveIndex(index)}
          >
            <article className="overflow-hidden rounded-[24px] border border-white/10 bg-[#141414] shadow-[0_22px_80px_rgba(0,0,0,0.18)]">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={memory.coverImage}
                  alt={memory.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="mt-2 text-2xl font-semibold text-white">{memory.title}</h3>
                </div>
              </div>
            </article>
          </Link>
        ))}
      </div>
    </div>
  );
}
