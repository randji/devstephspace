"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
export function DevicePreview({ animate = true }: { animate?: boolean }) {
  const root = useRef<HTMLDivElement>(null),
    video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (!animate || !video.current) return;
    const clip = video.current,
      motion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const sync = () => {
      if (visible && !motion.matches && !document.hidden) {
        if (!clip.getAttribute("src")) clip.src = clip.dataset.src!;
        void clip.play().catch(() => {});
      } else clip.pause();
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        sync();
      },
      { threshold: 0.2 },
    );
    observer.observe(root.current!);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      clip.pause();
    };
  }, [animate]);
  return (
    <div
      ref={root}
      className="device-preview"
      role="img"
      aria-label="Aperçus réels du prototype de portfolio danse sur ordinateur et téléphone"
    >
      <div className="device-laptop">
        <Image
          src="/studio/demo/desktop.webp"
          width={1088}
          height={680}
          alt=""
          sizes="(max-width:767px) 85vw, 520px"
        />
        {animate && (
          <video
            ref={video}
            muted
            loop
            playsInline
            preload="none"
            data-src="/studio/demo/preview.mp4"
            style={{ opacity: 0 }}
            onPlaying={(event) => {
              event.currentTarget.style.opacity = "1";
            }}
            onPause={(event) => {
              event.currentTarget.style.opacity = "0";
            }}
            onError={(event) => {
              event.currentTarget.style.opacity = "0";
            }}
            tabIndex={-1}
            aria-hidden="true"
          />
        )}
      </div>
      <div className="device-phone">
        <Image
          src="/studio/demo/mobile.webp"
          width={390}
          height={844}
          alt=""
          sizes="(max-width:767px) 22vw, 140px"
        />
      </div>
    </div>
  );
}
