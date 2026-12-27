"use client";
import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { profile } from "@/data/portfolio";

/** The tilted portrait. The photo and its backing plate turn apart on scroll. */
export default function HeroPhoto() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["center center", "end start"],
  });
  const photo = useTransform(scrollYProgress, [0, 1], [-5, -15]);
  const plate = useTransform(scrollYProgress, [0, 1], [4, 14]);

  return (
    <div
      ref={ref}
      data-blobity-tooltip="Soft man"
      className="enter relative mx-auto aspect-[5/6] w-[min(76%,300px)] md:w-[92%] md:max-w-[400px]"
      style={{ "--delay": "120ms" } as React.CSSProperties}
    >
      <motion.div
        aria-hidden
        style={{ rotate: reduce ? 4 : plate }}
        className="absolute inset-0 rounded-[32px] bg-sand"
      />
      <motion.div
        style={{ rotate: reduce ? -5 : photo }}
        className="absolute inset-0 overflow-hidden rounded-[32px]"
      >
        <Image
          src="/prashant7023.jpg"
          alt={`Portrait of ${profile.name}, smiling in front of a fountain`}
          fill
          priority
          sizes="(min-width: 768px) 400px, 300px"
          className="object-cover object-[52%_40%]"
        />
      </motion.div>
    </div>
  );
}
