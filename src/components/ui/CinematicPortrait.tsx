"use client";

import Image from "next/image";
import { motion, useMotionTemplate, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef, type PointerEvent } from "react";
import styles from "./CinematicPortrait.module.css";

const image = "/ahmed-fullscreen-hero.webp";
const sizes = "(max-aspect-ratio: 16/9) 178svh, 100vw";
const scrollSpring = { stiffness: 110, damping: 28, mass: 0.7 };

export function CinematicPortrait() {
  const frame = useRef<HTMLElement>(null);
  const artwork = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start start", "end start"] });
  const progress = useSpring(scrollYProgress, scrollSpring);
  const imageOffset = useTransform(progress, [0, 0.78], ["0%", "6%"]);
  const imageScale = useTransform(progress, [0, 0.78], [1, 1.15]);
  const wordX = useTransform(progress, [0, 0.4, 0.79], ["-2%", "4.2%", "-3.6%"]);
  const wordY = useTransform(progress, [0, 0.78], ["0%", "-12%"]);
  const wordOpacity = useTransform(progress, [0, 0.62, 0.95], [1, 1, 0.14]);
  const brightness = useTransform(progress, [0, 0.56, 1], [0.64, 0.94, 1]);
  const saturation = useTransform(progress, [0, 0.56, 1], [0.22, 0.9, 1]);
  const tone = useMotionTemplate`brightness(${brightness}) saturate(${saturation})`;

  function moveSpotlight(event: PointerEvent<HTMLElement>) {
    const stage = artwork.current;
    if (event.pointerType === "touch" || !stage) return;
    const rect = stage.getBoundingClientRect();
    stage.style.setProperty("--spot-x", `${((event.clientX - rect.left) / rect.width) * 100}%`);
    stage.style.setProperty("--spot-y", `${((event.clientY - rect.top) / rect.height) * 100}%`);
  }

  return (
    <section ref={frame} aria-label="Ahmed Barakat portfolio" className={styles.frame} onPointerEnter={moveSpotlight} onPointerMove={moveSpotlight}>
      <motion.div ref={artwork} className={styles.artwork} style={reduceMotion ? undefined : { y: imageOffset, scale: imageScale }}>
        <motion.div className={`${styles.scene} ${styles.shaded}`} style={reduceMotion ? undefined : { filter: tone }}>
          <Image src={image} alt="Studio portrait of Ahmed Barakat" fill sizes={sizes} loading="eager" fetchPriority="high" />
        </motion.div>

        <motion.span className={styles.word} style={reduceMotion ? undefined : { x: wordX, y: wordY, opacity: wordOpacity }} aria-hidden="true">
          Portfolio
        </motion.span>

        <motion.div className={`${styles.scene} ${styles.shaded} ${styles.subject}`} style={reduceMotion ? undefined : { filter: tone }} aria-hidden="true">
          <Image src={image} alt="" fill sizes={sizes} />
        </motion.div>

        <div className={styles.spotlight} aria-hidden="true">
          <div className={styles.scene}>
            <Image src={image} alt="" fill sizes={sizes} />
          </div>
        </div>
      </motion.div>
      <div className={styles.caption}>
        <p>Ahmed Barakat</p>
        <a href="#work">Explore work <span aria-hidden="true">↓</span></a>
      </div>
    </section>
  );
}
