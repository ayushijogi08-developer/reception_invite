import { useEffect, useState } from 'react';
import { FIRST_SCREEN_IMAGES } from '../data/invite';

const MIN_LOADER_MS = 1200;
const MAX_LOADER_MS = 4000;

function preloadImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = src;
    if (img.complete) {
      resolve();
      return;
    }
    const done = () => resolve();
    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(done, done);
      } else {
        done();
      }
    };
    img.onerror = done;
  });
}

export interface PreloaderState {
  progress: number;
  isReady: boolean;
}

export function useFirstScreenPreloader(): PreloaderState {
  const [progress, setProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const totalTasks = FIRST_SCREEN_IMAGES.length + 1; // images + fonts
    let completed = 0;

    const markOneDone = () => {
      if (cancelled) return;
      completed += 1;
      setProgress(Math.min(1, completed / totalTasks));
    };

    const fontsTask = (
      typeof document !== 'undefined' && document.fonts?.ready
        ? document.fonts.ready.then(() => undefined)
        : Promise.resolve()
    ).then(markOneDone);

    const imageTasks = FIRST_SCREEN_IMAGES.map((src) =>
      preloadImage(src).then(markOneDone),
    );

    const minTimer = new Promise<void>((resolve) => {
      window.setTimeout(resolve, MIN_LOADER_MS);
    });

    const maxTimer = new Promise<void>((resolve) => {
      window.setTimeout(resolve, MAX_LOADER_MS);
    });

    const assetsAndMin = Promise.all([
      Promise.all([fontsTask, ...imageTasks]),
      minTimer,
    ]);

    Promise.race([assetsAndMin, maxTimer]).then(() => {
      if (cancelled) return;
      setProgress(1);
      setIsReady(true);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return { progress, isReady };
}
