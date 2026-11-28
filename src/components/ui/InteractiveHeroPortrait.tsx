"use client";

import type { PointerEvent } from "react";
import Image from "next/image";
import styles from "./InteractiveHeroPortrait.module.css";

interface InteractiveHeroPortraitProps {
  src: string;
  alt: string;
}

const imageSizes = "(max-width: 416px) calc(100vw - 32px), 384px";

export function InteractiveHeroPortrait({ src, alt }: InteractiveHeroPortraitProps) {
  function moveSpotlight(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch") return;
    const frame = event.currentTarget;
    const rect = frame.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const y = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));

    frame.style.setProperty("--spot-x", `${x * 100}%`);
    frame.style.setProperty("--spot-y", `${y * 100}%`);
    frame.style.setProperty("--word-x", `${(0.5 - x) * 20}px`);
    frame.style.setProperty("--word-y", `${(0.5 - y) * 12}px`);
  }

  function resetSpotlight(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.style.removeProperty("--word-x");
    event.currentTarget.style.removeProperty("--word-y");
  }

  return (
    <div
      className={styles.frame}
      onPointerMove={moveSpotlight}
      onPointerLeave={resetSpotlight}
      onPointerCancel={resetSpotlight}
    >
      <span aria-hidden="true" className={styles.word}>Portfolio</span>
      <div className={styles.subject}>
        <Image src={src} alt={alt} fill preload sizes={imageSizes} className={styles.base} />
        <div aria-hidden="true" className={styles.reveal}>
          <Image src={src} alt="" fill sizes={imageSizes} className={styles.lit} />
        </div>
      </div>
    </div>
  );
}
