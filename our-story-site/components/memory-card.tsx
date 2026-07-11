'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import type { MemoryItem } from '@/data/memories';

export function MemoryCard({ memory }: { memory: MemoryItem }) {
  return (
    <motion.article
      whileHover={{ scale: 1.02, y: -4 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="group overflow-hidden rounded-[20px] border border-white/10 bg-[#1b1b1b]"
    >
      <Link href={`/memories/${memory.slug}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            src={memory.coverImage}
            alt={memory.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
            <h3 className="mt-2 text-xl font-semibold text-white">{memory.title}</h3>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
