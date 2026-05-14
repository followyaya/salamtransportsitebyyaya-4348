import { useEffect, useRef, useCallback } from "react";

interface ScrollVideoOptions {
  /** Number of viewport heights the scroll zone occupies */
  scrollHeight?: number;
}

export function useScrollVideo(options: ScrollVideoOptions = {}) {
  const { scrollHeight = 4 } = options;
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);

  const handleScroll = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    rafRef.current = requestAnimationFrame(() => {
      const video = videoRef.current;
      const container = containerRef.current;
      if (!video || !container || !video.duration) return;

      const rect = container.getBoundingClientRect();
      const containerHeight = container.offsetHeight;
      const viewportHeight = window.innerHeight;

      // Calculate progress: 0 when top of container is at top of viewport,
      // 1 when bottom of scroll zone has passed
      const scrollStart = -rect.top;
      const scrollRange = containerHeight - viewportHeight;

      if (scrollRange <= 0) return;

      const progress = Math.max(0, Math.min(1, scrollStart / scrollRange));
      const targetTime = progress * video.duration;

      // Smooth out the time to avoid jitter
      const diff = Math.abs(targetTime - lastTimeRef.current);
      if (diff > 0.02) {
        // Lerp for smoothness
        const smoothTime =
          lastTimeRef.current + (targetTime - lastTimeRef.current) * 0.3;
        video.currentTime = smoothTime;
        lastTimeRef.current = smoothTime;
      }
    });
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [handleScroll]);

  return { videoRef, containerRef, scrollHeight };
}
