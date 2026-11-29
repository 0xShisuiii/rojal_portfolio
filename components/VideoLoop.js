"use client";
import { useEffect, useRef } from "react";

// Muted looping preview that plays only while on screen and respects reduced motion.
export default function VideoLoop({ id }) {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          const p = v.play();
          if (p && p.catch) p.catch(() => {});
        } else v.pause();
      },
      { threshold: 0.5 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} muted loop playsInline preload="metadata" poster={`/assets/${id}.jpg`} src={`/assets/${id}.mp4`} />;
}
