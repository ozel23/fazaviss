import { GalleryGrid } from '@/components/gallery-grid';
import { galleryImages } from '@/data/gallery';

export default function GalleryPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-16 sm:px-8 lg:px-10">
      <div className="mb-10 max-w-2xl">
        <p className="text-sm uppercase tracking-[0.35em] text-white/50">Gallery</p>
        <h1 className="mt-3 text-4xl font-semibold text-white sm:text-5xl">A quiet archive of the moments we kept close.</h1>
      </div>
      <GalleryGrid images={galleryImages} />
    </main>
  );
}
