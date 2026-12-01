"use client";

import { useRef, useState } from "react";
import css from "./Realizations.module.css";

/** Muted preview on hover (desktop); tap/click enables playback with sound and native controls. Never autoplays. */
export function ReelPlayer({ id, poster, label, hasAv1 }: { id: string; poster: string; label: string; hasAv1: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const [controlsShown, setControlsShown] = useState(false);

  const preview = () => {
    const v = video.current;
    if (!v || v.controls) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.muted = true;
    v.play().catch(() => {});
  };

  const stopPreview = () => {
    const v = video.current;
    if (!v || v.controls) return;
    v.pause();
  };

  const playWithControls = () => {
    const v = video.current;
    if (!v) return;
    v.controls = true;
    v.muted = false;
    setControlsShown(true);
    v.play().catch(() => {});
  };

  return (
    <figure className={css.reel} onPointerEnter={(e) => e.pointerType === "mouse" && preview()} onPointerLeave={stopPreview}>
      <video
        ref={video}
        className={css.reelVideo}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={label}
        onClick={() => {
          if (!controlsShown) playWithControls();
        }}
      >
        {hasAv1 ? <source src={`/media/reels/reel-${id}.av1.mp4`} type='video/mp4; codecs="av01.0.05M.08"' /> : null}
        <source src={`/media/reels/reel-${id}.mp4`} type="video/mp4" />
      </video>
      {!controlsShown ? (
        <button type="button" className={css.play} onClick={playWithControls}>
          <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden>
            <path d="M8 5v14l11-7z" fill="currentColor" />
          </svg>
          <span className="visually-hidden">Odtwórz: {label}</span>
        </button>
      ) : null}
      <figcaption className={css.reelCaption}>{label}</figcaption>
    </figure>
  );
}
