import { useEffect, useRef, useState } from "react";
import { cn } from "../utils/cn";

type LazyVideoProps = {
  src: string;
  title: string;
  className?: string;
};

export function LazyVideo({ src, title, className }: LazyVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          setIsVisible(true);
        } else {
          setIsVisible(false);
        }
      },
      { threshold: 0.15, rootMargin: "150px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Trigger play/pause AFTER `src` is attached (fixes first-intersect race condition)
  useEffect(() => {
    const el = videoRef.current;
    if (!el || !shouldLoad) return;

    if (isVisible && !prefersReducedMotion) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, [shouldLoad, isVisible, prefersReducedMotion]);

  return (
    <video
      ref={videoRef}
      src={shouldLoad ? src : undefined}
      title={title}
      aria-label={title}
      preload={shouldLoad ? "metadata" : "none"}
      loop
      muted
      playsInline
      controls
      className={cn(
        "aspect-video w-full rounded-xl border border-rule bg-surface-subtle object-cover",
        className
      )}
    />
  );
}
