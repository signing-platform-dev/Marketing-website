"use client";

import { homeHeroSlides } from "@/content/visuals";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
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
        <AnimatePresence initial={false}>
          <motion.div
            key={active.src}
            className="absolute inset-0"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
          >
            <Image
              src={active.src}
              alt={active.alt}
              fill
              priority={activeIndex === 0}
              sizes="(min-width: 1024px) 58vw, 100vw"
              style={{ objectPosition: active.objectPosition ?? "center" }}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="home-hero-media-badge z-10">
        <span>{active.label}</span>
        <div className="flex items-center gap-1" role="group" aria-label="Signing examples">
          {homeHeroSlides.map((slide, index) => (
            <button
              key={slide.src}
              type="button"
              aria-label={`Show ${slide.label} signing example`}
              aria-current={index === activeIndex ? "true" : undefined}
              onClick={() => setActiveIndex(index)}
              className="flex h-6 w-6 items-center justify-center border-0 bg-transparent p-0"
            >
              <span
                aria-hidden="true"
                className={
                  index === activeIndex
                    ? "h-2.5 w-2.5 rounded-full bg-[var(--signy-plum)]"
                    : "h-2.5 w-2.5 rounded-full border border-[var(--signy-border-strong)] bg-white"
                }
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
