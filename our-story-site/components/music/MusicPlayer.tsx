'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ChevronUp, Volume2, Play, Pause, Music2 } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { music } from '@/data/music';

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${minutes}:${secs.toString().padStart(2, '0')}`;
}

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.65);
  const [muted, setMuted] = useState(false);

  const progress = useMemo(() => (duration > 0 ? currentTime / duration : 0), [currentTime, duration]);

  const createAudio = useCallback(() => {
    if (audioRef.current) return;
    const audio = new Audio(music.file);
    audio.preload = 'metadata';
    audio.loop = true;
    audio.volume = volume;
    audio.muted = muted;
    audioRef.current = audio;

    audio.addEventListener('loadedmetadata', () => {
      setDuration(audio.duration || 0);
      if (currentTime > 0 && currentTime < audio.duration) {
        audio.currentTime = currentTime;
      }
    });

    audio.addEventListener('timeupdate', () => {
      setCurrentTime(audio.currentTime);
    });

    audio.addEventListener('ended', () => {
      setPlaying(false);
    });
  }, [currentTime, muted, volume]);

  const togglePlay = useCallback(async () => {
    if (!audioRef.current) {
      createAudio();
    }

    const audio = audioRef.current;
    if (!audio) return;

    try {
      if (!audio.paused) {
        audio.pause();
        setPlaying(false);
      } else {
        if (currentTime > 0 && currentTime < audio.duration) {
          audio.currentTime = currentTime;
        }
        await audio.play();
        setPlaying(true);
      }
    } catch {
      setPlaying(false);
    }
  }, [createAudio, currentTime]);

  const handleVolumeChange = useCallback((value: number) => {
    const audio = audioRef.current;
    const nextVolume = Math.max(0, Math.min(1, value));
    setVolume(nextVolume);
    if (audio) audio.volume = nextVolume;
    if (nextVolume > 0) setMuted(false);
  }, []);

  const handleToggleMute = useCallback(() => {
    const audio = audioRef.current;
    const nextMuted = !muted;
    setMuted(nextMuted);
    if (audio) audio.muted = nextMuted;
  }, [muted]);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.target instanceof HTMLElement && ['INPUT', 'TEXTAREA', 'BUTTON'].includes(event.target.tagName)) {
        return;
      }

      switch (event.key) {
        case ' ': {
          event.preventDefault();
          togglePlay();
          break;
        }
        case 'ArrowUp': {
          event.preventDefault();
          handleVolumeChange(Math.min(1, volume + 0.05));
          break;
        }
        case 'ArrowDown': {
          event.preventDefault();
          handleVolumeChange(Math.max(0, volume - 0.05));
          break;
        }
        case 'm':
        case 'M': {
          event.preventDefault();
          handleToggleMute();
          break;
        }
      }
    },
    [handleToggleMute, handleVolumeChange, togglePlay, volume]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    const savedState = window.localStorage.getItem('music-player-state');
    if (savedState) {
      try {
        const { currentTime: savedTime, volume: savedVolume, muted: savedMuted } = JSON.parse(savedState);
        setCurrentTime(savedTime ?? 0);
        setVolume(savedVolume ?? 0.65);
        setMuted(savedMuted ?? false);
      } catch {
        // Ignore invalid saved state.
      }
    }
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
    audio.muted = muted;
  }, [muted, volume]);

  useEffect(() => {
    const handleBeforeUnload = () => {
      window.localStorage.setItem(
        'music-player-state',
        JSON.stringify({
          playing,
          currentTime,
          volume,
          muted,
        })
      );
    };
    window.addEventListener('pagehide', handleBeforeUnload);
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => {
      window.removeEventListener('pagehide', handleBeforeUnload);
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [currentTime, muted, playing, volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
    audio.muted = muted;
  }, [muted, volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing && audio.paused) {
      audio.play().catch(() => setPlaying(false));
    }
    if (!playing && !audio.paused) {
      audio.pause();
    }
  }, [playing]);

  useEffect(() => {
    if (audioRef.current && currentTime > 0 && Math.abs(audioRef.current.currentTime - currentTime) > 1) {
      audioRef.current.currentTime = currentTime;
    }
  }, [currentTime]);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-end">
      <AnimatePresence>
        <motion.button
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="group flex items-center rounded-[16px] border border-white/10 bg-white/10 px-4 py-3 text-left shadow-[0_16px_40px_rgba(0,0,0,0.3)] backdrop-blur-xl transition hover:border-white/20"
          onClick={() => setExpanded((value) => !value)}
          aria-expanded={expanded}
          aria-label="Toggle music player"
          type="button"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-white/15 to-white/5 text-white shadow-lg shadow-black/20">
              <Music2 size={20} />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.32em] text-white/70">Music</p>
              <p className="max-w-xs text-sm font-semibold text-white">{music.title}</p>
            </div>
            <div className="flex items-center justify-center rounded-full bg-white/10 px-2 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-white/80">
              {expanded ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
            </div>
          </div>
        </motion.button>
      </AnimatePresence>

      <AnimatePresence>
        {expanded ? (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="ml-4 w-[320px] rounded-[20px] border border-white/10 bg-white/10 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.35)] backdrop-blur-3xl"
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-white">{music.title}</p>
                <p className="text-xs uppercase tracking-[0.3em] text-white/60">{music.artist}</p>
              </div>
              <button
                type="button"
                onClick={togglePlay}
                className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-white transition hover:bg-white/15"
                aria-label={playing ? 'Pause background music' : 'Play background music'}
              >
                {playing ? <Pause size={18} /> : <Play size={18} />}
              </button>
            </div>

            <div className="space-y-4">
              <button
                type="button"
                onClick={togglePlay}
                className="flex w-full items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:border-white/20 hover:bg-white/10"
              >
                {playing ? 'Pause' : 'Play'}
              </button>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-white/60">
                  <span>Volume</span>
                  <span>{muted ? 'Muted' : `${Math.round(volume * 100)}%`}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Volume2 size={18} className="text-white/70" />
                  <input
                    aria-label="Volume"
                    type="range"
                    min={0}
                    max={1}
                    step={0.01}
                    value={muted ? 0 : volume}
                    onChange={(event) => handleVolumeChange(parseFloat(event.target.value))}
                    className="h-1 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-white"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-white/60">
                  <span>Progress</span>
                  <span>{duration > 0 ? `${formatTime(currentTime)} / ${formatTime(duration)}` : '0:00'}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-gradient-to-r from-rose-400 via-fuchsia-400 to-cyan-400" style={{ width: `${progress * 100}%` }} />
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
