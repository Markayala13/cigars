"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef, type VideoHTMLAttributes } from "react";

type LoopVideoProps = Omit<VideoHTMLAttributes<HTMLVideoElement>, "muted" | "autoPlay" | "loop" | "playsInline" | "preload"> & {
  /**
   * Download and play only while the video is near the viewport, and pause it when it leaves.
   * Use for anything below the first screen so phones don't fetch every video on load.
   */
  lazy?: boolean;
  /** Keep the video paused (e.g. while a lightbox plays a film with sound). */
  hold?: boolean;
};

/**
 * Muted, looping, inline video. React does not serialize `muted` into server HTML,
 * so browsers can refuse the autoplay attempt; this sets it on the element and calls play().
 */
export const LoopVideo = forwardRef<HTMLVideoElement, LoopVideoProps>(function LoopVideo(
  { lazy = false, hold = false, ...props },
  forwarded,
) {
  const ref = useRef<HTMLVideoElement>(null);
  const inView = useRef(!lazy);
  const holdRef = useRef(hold);
  useImperativeHandle(forwarded, () => ref.current as HTMLVideoElement);

  const sync = () => {
    const v = ref.current;
    if (!v) return;
    if (inView.current && !holdRef.current) {
      if (v.preload !== "auto") v.preload = "auto";
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  };

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    if (!lazy) sync();
    // Every loop pauses off screen; lazy ones also wait for it before downloading
    const io = new IntersectionObserver(
      ([entry]) => {
        inView.current = entry.isIntersecting;
        sync();
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [lazy]);

  useEffect(() => {
    holdRef.current = hold;
    sync();
  }, [hold]);

  return <video ref={ref} muted loop playsInline autoPlay={!lazy} preload={lazy ? "none" : "auto"} {...props} />;
});
