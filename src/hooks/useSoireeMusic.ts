import { useCallback, useEffect, useRef, useState } from 'react';
import { INVITE_LINKS } from '../data/invite';

const TARGET_VOLUME = 0.4;
const FADE_DURATION_MS = 2000;

export function useSoireeMusic() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeFrameRef = useRef<number | null>(null);
  const userPausedRef = useRef(false);

  const [hasStarted, setHasStarted] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const cancelFade = useCallback(() => {
    if (fadeFrameRef.current !== null) {
      cancelAnimationFrame(fadeFrameRef.current);
      fadeFrameRef.current = null;
    }
  }, []);

  const fadeToVolume = useCallback(
    (audio: HTMLAudioElement, to: number, durationMs: number) => {
      cancelFade();
      const from = audio.volume;
      const start = performance.now();

      const step = (now: number) => {
        const progress = Math.min((now - start) / durationMs, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        audio.volume = Math.max(0, Math.min(1, from + (to - from) * eased));
        if (progress < 1) {
          fadeFrameRef.current = requestAnimationFrame(step);
        } else {
          fadeFrameRef.current = null;
        }
      };

      fadeFrameRef.current = requestAnimationFrame(step);
    },
    [cancelFade],
  );

  const ensureAudio = useCallback(() => {
    if (!audioRef.current) {
      const audio = new Audio(INVITE_LINKS.musicUrl);
      audio.loop = true;
      audio.preload = 'none';
      audio.volume = 0;
      audioRef.current = audio;
    }
    return audioRef.current;
  }, []);

  const startOnTap = useCallback(() => {
    if (hasStarted) return;
    const audio = ensureAudio();
    audio.volume = 0;
    audio
      .play()
      .then(() => {
        setHasStarted(true);
        setIsPlaying(true);
        setIsMuted(false);
        userPausedRef.current = false;
        fadeToVolume(audio, TARGET_VOLUME, FADE_DURATION_MS);
      })
      .catch(() => {
        // Ignore if audio asset is not yet placed or browser blocks playback
      });
  }, [ensureAudio, fadeToVolume, hasStarted]);

  const toggleMute = useCallback(() => {
    const audio = ensureAudio();

    if (!hasStarted) {
      startOnTap();
      return;
    }

    if (isMuted || audio.paused) {
      userPausedRef.current = false;
      audio.muted = false;
      audio
        .play()
        .then(() => {
          setIsMuted(false);
          setIsPlaying(true);
          fadeToVolume(audio, TARGET_VOLUME, 600);
        })
        .catch(() => {});
    } else {
      userPausedRef.current = true;
      cancelFade();
      audio.pause();
      setIsMuted(true);
      setIsPlaying(false);
    }
  }, [cancelFade, ensureAudio, fadeToVolume, hasStarted, isMuted, startOnTap]);

  useEffect(() => {
    const handleVisibilityChange = () => {
      const audio = audioRef.current;
      if (!audio || !hasStarted) return;

      if (document.hidden) {
        cancelFade();
        audio.pause();
        setIsPlaying(false);
      } else if (!userPausedRef.current && !isMuted) {
        audio
          .play()
          .then(() => {
            setIsPlaying(true);
            fadeToVolume(audio, TARGET_VOLUME, 600);
          })
          .catch(() => {});
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [cancelFade, fadeToVolume, hasStarted, isMuted]);

  useEffect(() => {
    return () => {
      cancelFade();
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, [cancelFade]);

  return {
    hasStarted,
    isMuted,
    isPlaying,
    startOnTap,
    toggleMute,
  };
}
