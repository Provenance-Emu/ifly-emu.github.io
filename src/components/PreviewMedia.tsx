'use client';

import { useEffect, useRef, type ReactNode } from 'react';

type Connection = EventTarget & { saveData?: boolean; effectiveType?: string; downlink?: number };

export default function PreviewMedia({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const videos = root.current?.querySelectorAll<HTMLVideoElement>('video[poster]');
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
        const eligible = canWarm() && near.has(video) && (hover.matches || video.hasAttribute('data-reel'));
        // Without a network estimate (including Safari), let the browser fetch just the header.
        video.preload = eligible ? (connection?.effectiveType || connection?.downlink ? 'auto' : 'metadata') : 'none';
      }
    };
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const video = entry.target as HTMLVideoElement;
        if (entry.isIntersecting) near.add(video);
        else near.delete(video);
      }
      if (document.readyState === 'complete') warm();
    }, { rootMargin: '160px' });

    const reel = root.current?.querySelector<HTMLVideoElement>('video[data-reel]');
    let startedReel = false;
    let reelInView = false;
    const updateReel = () => {
      if (!reel) return;
      if (!reelInView || document.hidden) {
        reel.pause();
      } else if (!startedReel && canWarm() && document.readyState === 'complete') {
        startedReel = true;
        void reel.play().catch(() => {}); // Native controls remain available if autoplay is blocked.
      }
    };
    const reelObserver = new IntersectionObserver(([entry]) => {
      reelInView = entry.intersectionRatio >= 0.5;
      updateReel();
    }, { threshold: 0.5 });
    if (reel) {
      reelObserver.observe(reel);
      // After a manual start or pause, scrolling must never restart the reel.
      reel.addEventListener('play', rememberStart);
    }
    function rememberStart() { startedReel = true; }

    for (const video of videos) {
      observer.observe(video);
      // Keep the poster painted underneath while the browser switches from its native
      // poster to its video surface. Reveal the surface on the first presented frame.
      video.style.backgroundImage = 'url(' + JSON.stringify(video.poster) + ')';
      video.style.backgroundSize = 'contain';
      video.style.backgroundRepeat = 'no-repeat';
      video.style.backgroundPosition = 'center';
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
      updateReel();
    };
    const preferencesChanged = () => {
      if (!canWarm()) reel?.pause();
      update();
    };
    window.addEventListener('load', update);
    document.addEventListener('visibilitychange', update);
    motion.addEventListener('change', preferencesChanged);
    hover.addEventListener('change', preferencesChanged);
    connection?.addEventListener('change', preferencesChanged);
    return () => {
      observer.disconnect();
      reelObserver.disconnect();
      reel?.removeEventListener('play', rememberStart);
      window.removeEventListener('load', update);
      document.removeEventListener('visibilitychange', update);
      motion.removeEventListener('change', preferencesChanged);
      hover.removeEventListener('change', preferencesChanged);
      connection?.removeEventListener('change', preferencesChanged);
      cleanups.forEach(cleanup => cleanup());
    };
  }, []);

  return <div ref={root}>{children}</div>;
}
