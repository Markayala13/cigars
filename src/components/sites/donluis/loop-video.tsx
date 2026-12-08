"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef, type VideoHTMLAttributes } from "react";

type LoopVideoProps = Omit<VideoHTMLAttributes<HTMLVideoElement>, "muted" | "autoPlay" | "loop" | "playsInline"> & {
  /** Start playing as soon as it can (muted autoplay). */
  autoStart?: boolean;
};

/**
 * Muted, looping, inline video. React does not serialize `muted` into server HTML,
 * so browsers can refuse the autoplay attempt; this sets it on the element and retries play().
 */
export const LoopVideo = forwardRef<HTMLVideoElement, LoopVideoProps>(function LoopVideo(
  { autoStart = true, ...props },
  forwarded,
) {
  const ref = useRef<HTMLVideoElement>(null);
  useImperativeHandle(forwarded, () => ref.current as HTMLVideoElement);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    if (autoStart) v.play().catch(() => {});
  }, [autoStart]);

  return <video ref={ref} muted loop playsInline autoPlay={autoStart} {...props} />;
});
