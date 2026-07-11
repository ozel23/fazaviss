'use client';

import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2, Maximize2, Gauge } from 'lucide-react';
import type { VideoItem } from '@/data/videos';

export function VideoPlayer({ videos }: { videos: VideoItem[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const currentVideo = videoRef.current;
    if (!currentVideo) return;

    currentVideo.load();
    setPlaying(false);
  }, [activeIndex]);

  const currentVideo = videos[activeIndex];

  return (
    <div className="space-y-6">
      <div className="overflow-hidden rounded-[24px] border border-white/10 bg-[#141414]">
        <video
          ref={videoRef}
          className="aspect-video w-full bg-black"
          controls
          preload="metadata"
          poster={currentVideo?.thumbnail}
        >
          <source src={currentVideo?.src} type="video/mp4" />
        </video>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => {
            const video = videoRef.current;
            if (!video) return;
            if (video.paused) video.play(); else video.pause();
            setPlaying(!video.paused);
          }}
          className="rounded-full border border-white/10 px-4 py-2 text-sm text-white/80 transition hover:border-white/25 hover:text-white"
        >
          {playing ? <Pause className="inline" size={16} /> : <Play className="inline" size={16} />}
        </button>
        <button type="button" className="rounded-full border border-white/10 px-4 py-2 text-sm text-white/80 transition hover:border-white/25 hover:text-white">
          <Volume2 className="inline" size={16} />
        </button>
        <button type="button" className="rounded-full border border-white/10 px-4 py-2 text-sm text-white/80 transition hover:border-white/25 hover:text-white">
          <Maximize2 className="inline" size={16} />
        </button>
        <button type="button" className="rounded-full border border-white/10 px-4 py-2 text-sm text-white/80 transition hover:border-white/25 hover:text-white">
          <Gauge className="inline" size={16} />
        </button>
      </div>

      <div className="flex flex-col gap-4">
        {videos.map((video, index) => (
          <button
            key={video.slug}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={`flex w-full flex-col rounded-[18px] border p-5 text-left transition ${
              activeIndex === index ? 'border-[#E50914]/70 bg-[#1b1b1b]' : 'border-white/10 bg-transparent'
            }`}
          >
            <p className="text-base font-semibold text-white">{video.title}</p>
            <p className="mt-2 text-sm text-white/60">{video.duration}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
