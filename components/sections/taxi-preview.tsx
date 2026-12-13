"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
export function TaxiPreview() {
  const root = useRef<HTMLDivElement>(null),
    video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const clip = video.current!,
      motion = matchMedia("(prefers-reduced-motion: reduce)");
    let started = false;
    const stop = () => {
      if (motion.matches || document.hidden) {
        clip.pause();
        setPlaying(false);
      }
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          clip.pause();
          setPlaying(false);
          return;
        }
        if (!started && !motion.matches) {
          started = true;
          clip.src = "/studio/taxi/taxi.webm";
          void clip.play().catch(() => setPlaying(false));
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(root.current!);
    motion.addEventListener("change", stop);
    document.addEventListener("visibilitychange", stop);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", stop);
      document.removeEventListener("visibilitychange", stop);
      clip.pause();
    };
  }, []);
  return (
    <div ref={root} className="taxi-preview">
      <Image
        src="/studio/taxi/taxi.webp"
        width={960}
        height={540}
        alt="Taxi entre nous, concept de service de trajet"
        sizes="(max-width:767px) 90vw, 520px"
        style={{ visibility: playing ? "hidden" : "visible" }}
      />
      <video
        ref={video}
        muted
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        style={{ opacity: playing ? 1 : 0 }}
        onPlaying={() => setPlaying(true)}
        onEnded={() => setPlaying(false)}
        onError={() => setPlaying(false)}
      />
    </div>
  );
}
