"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useMedia } from "./Motion";

/**
 * Silent looping clip used as a moving background.
 * play="view" runs it while it is on screen; play="hover" runs it while the mouse is over the nearest `.group`.
 */
export function LoopVideo({
  src,
  tall,
  poster,
  play,
  className = "",
  control = "",
}: {
  src: string;
  /** Version framed for upright screens, so phones get full sharpness without the hidden sides. */
  tall?: string;
  poster?: string;
  play: "view" | "hover";
  className?: string;
  /** Position classes for a pause button. Give one to any clip that starts by itself. */
  control?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const [running, setRunning] = useState(false);
  const still = useMedia("(prefers-reduced-motion: reduce)");

  useEffect(() => {
    const video = ref.current;
    if (!video || paused || still) return;
    video.muted = true;
    // Browsers refuse to play in some battery-saving modes; the still picture stays in place then.
    const start = () => void video.play().catch(() => {});
    const stop = () => video.pause();
    if (play === "hover") {
      const card = video.closest(".group");
      const enter = (event: Event) => (event as PointerEvent).pointerType === "mouse" && start();
      card?.addEventListener("pointerenter", enter);
      card?.addEventListener("pointerleave", stop);
      return () => {
        card?.removeEventListener("pointerenter", enter);
        card?.removeEventListener("pointerleave", stop);
        stop();
      };
    }
    const observer = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));
    observer.observe(video);
    return () => {
      observer.disconnect();
      stop();
    };
  }, [play, paused, still]);

  return (
    <>
      <video
        ref={ref}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        tabIndex={-1}
        aria-hidden="true"
        onPlaying={() => setRunning(true)}
        onPause={() => setRunning(false)}
        className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ${poster || running ? "" : "opacity-0"} ${className}`}
      >
        {tall && <source src={tall} media="(max-aspect-ratio: 3/4)" type="video/mp4" />}
        <source src={src} type="video/mp4" />
      </video>
      {control && !still && (
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          aria-label={paused ? "Play background film" : "Pause background film"}
          className={`absolute z-10 grid size-11 place-items-center rounded-full border border-white/60 text-white transition-colors hover:bg-white hover:text-ink ${control}`}
        >
          {paused ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
        </button>
      )}
    </>
  );
}
