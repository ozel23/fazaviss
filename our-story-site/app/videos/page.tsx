import { VideoPlayer } from '@/components/video-player';
import { videos } from '@/data/videos';

export default function VideosPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-16 sm:px-8 lg:px-10">
      <div className="mb-10 max-w-2xl">
        <p className="text-sm uppercase tracking-[0.35em] text-white/50">Video Vault</p>
        <h1 className="mt-3 text-4xl font-semibold text-white sm:text-5xl">The moving pieces of our story.</h1>
      </div>
      {videos.length > 0 ? <VideoPlayer videos={videos} /> : <p className="text-white/60">No videos available yet.</p>}
    </main>
  );
}
