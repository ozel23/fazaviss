'use client';

import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import type { MemoryItem } from '@/data/memories';

export function HeroSlideshow({ memories }: { memories: MemoryItem[] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % memories.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [memories.length]);

  const activeMemory = memories[activeIndex];

  return (
    <section className="relative isolate min-h-screen overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeMemory.slug}
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="absolute inset-0"
        >
          <Image
            src={activeMemory.coverImage}
            alt={activeMemory.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.18),transparent_40%),linear-gradient(90deg,rgba(0,0,0,0.78),rgba(0,0,0,0.38))]" />
          <div className="absolute inset-0 bg-black/55" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 flex min-h-screen flex-col justify-center px-6 py-24 sm:px-8 lg:px-10">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-4 text-sm uppercase tracking-[0.4em] text-white/70">Private Collection</p>
            <h1 className="text-4xl font-semibold leading-[0.95] text-white sm:text-5xl lg:text-7xl">
              Every Moment With You<br />Deserves To Be Remembered.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-white/75 sm:text-lg">
              A private place where every photo, every video, and every story becomes part of our journey.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/#latest-memories"
                className="rounded-full border border-white/15 bg-white/10 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/20"
              >
                Explore Memories
              </Link>
              <Link
                href="/gallery"
                className="rounded-full border border-[#E50914]/60 bg-[#E50914]/90 px-6 py-3 text-sm font-medium text-white transition hover:bg-[#E50914]"
              >
                Open Gallery
              </Link>
            </div>
          </div>
          <div className="max-w-sm rounded-[28px] border border-white/10 bg-black/40 p-6 backdrop-blur-xl">
            <p className="text-sm uppercase tracking-[0.35em] text-white/60">Story</p>
            <h2 className="mt-4 text-2xl font-semibold text-white">{activeMemory.title}</h2>
            <p className="mt-2 text-sm leading-7 text-white/70">{activeMemory.story}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
