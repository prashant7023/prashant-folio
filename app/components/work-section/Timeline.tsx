"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll } from "framer-motion";
import { experience } from "@/data/portfolio";
import TimelineItem from "./TimelineItem";

export default function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 60%", "end 60%"],
  });

  return (
    <div className="mt-28 md:mt-40">
      <h2 className="section-title">Work experience</h2>

      <div ref={ref} className="relative mt-10 md:mt-16">
        {/* The line fills as you read down the list. */}
        <div
          aria-hidden
          className="absolute bottom-0 left-7 top-0 w-0.5 bg-line"
        >
          <motion.div
            style={{ scaleY: reduce ? 1 : scrollYProgress }}
            className="h-full w-full origin-top bg-sand"
          />
        </div>

        <ol className="flex flex-col gap-14 md:gap-20">
          {experience.map((job) => (
            <TimelineItem key={`${job.company}-${job.duration}`} job={job} />
          ))}
        </ol>
      </div>
    </div>
  );
}
