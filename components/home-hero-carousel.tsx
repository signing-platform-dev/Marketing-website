"use client";

import { homeHeroSlides } from "@/content/visuals";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";

export function HomeHeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const active = homeHeroSlides[activeIndex];

  useEffect(() => {
    if (reduceMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % homeHeroSlides.length);
    }, 6_000);

    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  return (
    <div className="home-hero-media">
      <div className="home-hero-media-stage">
        {homeHeroSlides.map((slide, index) => {
          const isActive = index === activeIndex;

          return (
            <motion.div
              key={slide.src}
              className="absolute inset-0"
              aria-hidden={!isActive}
              animate={{ opacity: isActive ? 1 : 0 }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.55, ease: "easeOut" }}
              style={{ pointerEvents: isActive ? "auto" : "none" }}
            >
              <Image
                src={slide.src}
                alt={isActive ? slide.alt : ""}
                fill
                loading="eager"
                sizes="(min-width: 1024px) 58vw, 100vw"
                style={{ objectPosition: slide.objectPosition ?? "center" }}
              />
            </motion.div>
          );
        })}
      </div>

      <div className="home-hero-media-badge z-10">
        <span>{active.label}</span>
        <div className="flex items-center gap-1.5" role="group" aria-label="Signing examples">
          {homeHeroSlides.map((slide, index) => (
            <button
              key={slide.src}
              type="button"
              aria-label={`Show ${slide.label} signing example`}
              aria-current={index === activeIndex ? "true" : undefined}
              onClick={() => setActiveIndex(index)}
              className={
                index === activeIndex
                  ? "inline-flex h-8 min-w-8 items-center justify-center rounded-md border border-[var(--signy-plum)] bg-[var(--signy-lavender)] px-2 text-xs font-semibold text-[var(--signy-plum)]"
                  : "inline-flex h-8 min-w-8 items-center justify-center rounded-md border border-[var(--signy-border)] bg-white px-2 text-xs font-medium text-[var(--signy-muted)] hover:border-[var(--signy-plum)] hover:text-[var(--signy-plum)]"
              }
            >
              {index + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
