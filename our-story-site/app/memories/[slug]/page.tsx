import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { memories } from '@/data/memories';

export function generateStaticParams() {
  return memories.map((memory) => ({ slug: memory.slug }));
}

export default function MemoryDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  return <MemoryDetailClient params={params} />;
}

async function MemoryDetailClient({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const memory = memories.find((entry) => entry.slug === slug);

  if (!memory) notFound();

  return (
    <main className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-16 sm:px-8 lg:px-10">
      <Link href="/" className="mb-8 text-sm uppercase tracking-[0.35em] text-white/60 transition hover:text-white">
        ← Back home
      </Link>

      <section className="overflow-hidden rounded-[28px] border border-white/10 bg-[#141414]">
        <div className="relative aspect-[16/9] overflow-hidden">
          <Image src={memory.coverImage} alt={memory.title} fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-8 sm:p-10">
            <h1 className="mt-3 text-4xl font-semibold text-white sm:text-5xl">{memory.title}</h1>
          </div>
        </div>

        <div className="grid gap-10 p-8 sm:p-10 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <h2 className="text-2xl font-semibold text-white">The Story</h2>
            <p className="mt-4 text-base leading-8 text-white/75">{memory.story}</p>
          </div>
          <div className="rounded-[20px] border border-white/10 bg-[#1b1b1b] p-6">
            <p className="text-sm uppercase tracking-[0.35em] text-white/50">Story</p>
            <p className="mt-3 text-xl font-semibold text-white">{memory.title}</p>
            <p className="mt-3 text-sm leading-7 text-white/65">{memory.story}</p>
          </div>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-white">Photo Gallery</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {memory.images.map((image) => (
            <div key={image} className="overflow-hidden rounded-[20px] border border-white/10 bg-[#141414]">
              <div className="relative aspect-[4/5]">
                <Image src={image} alt={memory.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-white">Video Gallery</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {memory.videos.map((video) => (
            <div key={video} className="overflow-hidden rounded-[20px] border border-white/10 bg-[#141414] p-4">
              <video className="aspect-video w-full rounded-[14px] bg-black" controls preload="metadata">
                <source src={video} type="video/mp4" />
              </video>
            </div>
          ))}
        </div>
      </section>

    </main>
  );
}
