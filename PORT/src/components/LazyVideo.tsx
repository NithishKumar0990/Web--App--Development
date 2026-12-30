import React, { useEffect, useRef, useState } from "react";

interface LazyVideoProps {
  src: string;
  title?: string;
  className?: string;
  style?: React.CSSProperties;
}

export default function LazyVideo({ src, title, className, style }: LazyVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          videoRef.current?.play().catch(() => {});
        } else {
          videoRef.current?.pause();
        }
      },
      { threshold: 0.15, rootMargin: "150px" }
    );

    const currentRef = videoRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <video
      ref={videoRef}
      src={shouldLoad ? src : undefined}
      aria-label={title}
      preload="metadata"
      loop
      muted
      playsInline
      controls
      className={className}
      style={style}
    />
  );
}
