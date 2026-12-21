'use client';

import { useEffect, useRef, type ReactNode } from 'react';

type Connection = EventTarget & { saveData?: boolean; effectiveType?: string; downlink?: number };

export default function PreviewMedia({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const videos = root.current?.querySelectorAll<HTMLVideoElement>('video[poster], video[data-poster]');
    if (!videos?.length) return;
    const motion = matchMedia('(prefers-reduced-motion: no-preference)');
    const hover = matchMedia('(any-hover: hover)');
    const connection = (navigator as Navigator & { connection?: Connection }).connection;
    const near = new Set<HTMLVideoElement>();
    const canWarm = () => motion.matches && !document.hidden && !connection?.saveData &&
      (!connection?.effectiveType || connection.effectiveType === '4g') &&
      (connection?.downlink === undefined || connection.downlink >= 2);
    const cleanups: (() => void)[] = [];
    const warm = () => {
      for (const video of videos) {
        if (!video.paused) continue;
        const eligible = canWarm() && near.has(video) && hover.matches;
        // Without a network estimate (including Safari), let the browser fetch just the header.
        video.preload = eligible ? (connection?.effectiveType || connection?.downlink ? 'auto' : 'metadata') : 'none';
      }
    };
    // preload="none" only defers video bytes. Keep offscreen posters and
    // their background copies out of the initial request queue too.
    function preparePoster(video: HTMLVideoElement) {
      if (video.dataset.poster) video.poster = video.dataset.poster;
      // Keep the poster painted underneath while the browser switches from its native
      // poster to its video surface. Reveal the surface on the first presented frame.
      video.style.backgroundImage = 'url(' + JSON.stringify(video.poster) + ')';
      video.style.backgroundSize = 'contain';
      video.style.backgroundRepeat = 'no-repeat';
      video.style.backgroundPosition = 'center';
    }
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const video = entry.target as HTMLVideoElement;
        if (entry.isIntersecting) {
          if (!video.poster) preparePoster(video);
          near.add(video);
        } else near.delete(video);
      }
      if (document.readyState === 'complete') warm();
    }, { rootMargin: '160px' });

    for (const video of videos) {
      observer.observe(video);
      if (video.poster) preparePoster(video);
      let frame: number | undefined;
      let raf: number | undefined;
      const reveal = () => { video.style.objectPosition = ''; };
      const cover = () => { video.style.objectPosition = '100000px 0'; };
      const firstFrame = () => {
        if ('requestVideoFrameCallback' in HTMLVideoElement.prototype) {
          frame = video.requestVideoFrameCallback(reveal);
        } else {
          raf = requestAnimationFrame(() => { raf = requestAnimationFrame(reveal); });
        }
      };
      if (video.paused && video.currentTime === 0) cover();
      video.addEventListener('playing', firstFrame);
      video.addEventListener('emptied', cover);
      cleanups.push(() => {
        if (frame !== undefined) video.cancelVideoFrameCallback(frame);
        if (raf !== undefined) cancelAnimationFrame(raf);
        video.removeEventListener('playing', firstFrame);
        video.removeEventListener('emptied', cover);
        reveal();
        video.style.backgroundImage = '';
      });
    }
    const update = () => {
      if (document.readyState === 'complete') warm();
    };
    window.addEventListener('load', update);
    document.addEventListener('visibilitychange', update);
    motion.addEventListener('change', update);
    hover.addEventListener('change', update);
    connection?.addEventListener('change', update);
    return () => {
      observer.disconnect();
      window.removeEventListener('load', update);
      document.removeEventListener('visibilitychange', update);
      motion.removeEventListener('change', update);
      hover.removeEventListener('change', update);
      connection?.removeEventListener('change', update);
      cleanups.forEach(cleanup => cleanup());
    };
  }, []);

  return <div ref={root}>{children}</div>;
}
