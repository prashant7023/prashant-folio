"use client";
import { useEffect } from "react";
import { useInView } from "react-intersection-observer";
import { useView } from "@/contexts/ViewContext";

/** A page section that marks its nav link active while it crosses mid-screen. */
export default function Section({
  id,
  className,
  children,
}: {
  id: string;
  className?: string;
  children: React.ReactNode;
}) {
  const { setSectionInView } = useView();
  const { ref, inView } = useInView({ rootMargin: "-45% 0px -50% 0px" });

  useEffect(() => {
    if (inView) setSectionInView(id);
  }, [inView, id, setSectionInView]);

  return (
    <section ref={ref} id={id} className={className}>
      {children}
    </section>
  );
}
