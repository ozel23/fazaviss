'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import type { GalleryImage } from '@/data/gallery';

export function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  useEffect(() => {
    if (!selectedImage) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedImage(null);
      }
      if (event.key === 'ArrowRight') {
        const index = images.findIndex((image) => image.src === selectedImage.src);
        const next = images[(index + 1) % images.length];
        setSelectedImage(next);
      }
      if (event.key === 'ArrowLeft') {
        const index = images.findIndex((image) => image.src === selectedImage.src);
        const prev = images[(index - 1 + images.length) % images.length];
        setSelectedImage(prev);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [images, selectedImage]);

  return (
    <>
      <div className="columns-1 gap-5 sm:columns-2 xl:columns-3">
        {images.map((image) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setSelectedImage(image)}
            className="group mb-5 block w-full overflow-hidden rounded-[20px] border border-white/10 bg-[#141414] text-left"
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 transition group-hover:bg-black/35" />
            </div>
            <div className="px-4 py-4">
              <p className="text-sm font-medium text-white">{image.title}</p>
            </div>
          </button>
        ))}
      </div>

      {selectedImage ? (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 p-4 sm:p-8" onClick={() => setSelectedImage(null)}>
          <button
            type="button"
            aria-label="Close lightbox"
            className="absolute right-4 top-4 rounded-full border border-white/15 bg-white/10 p-3 text-white backdrop-blur"
            onClick={() => setSelectedImage(null)}
          >
            <X size={20} />
          </button>
          <div className="relative max-h-[85vh] w-full max-w-5xl" onClick={(event) => event.stopPropagation()}>
            <div className="relative aspect-[4/5] sm:aspect-[3/4]">
              <Image
                src={selectedImage.src}
                alt={selectedImage.alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
            <p className="mt-4 text-center text-sm uppercase tracking-[0.35em] text-white/70">{selectedImage.title}</p>
          </div>
        </div>
      ) : null}
    </>
  );
}
