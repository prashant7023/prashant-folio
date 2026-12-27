"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { PiList, PiX } from "react-icons/pi";
import { useView } from "@/contexts/ViewContext";
import SocialLinks from "../ui/SocialLinks";
import useLiquidGlass from "../ui/useLiquidGlass";

const nav = [
  { id: "home", label: "Home" },
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export default function Header() {
  const { sectionInView } = useView();
  const [menuOpen, setMenuOpen] = useState(false);

  // Which way the visitor moved to reach this section, for the underline.
  const index = nav.findIndex(({ id }) => id === sectionInView);
  const [last, setLast] = useState({ index, scroll: "down" });
  if (last.index !== index) {
    setLast({ index, scroll: index > last.index ? "down" : "up" });
  }

  const toggleRef = useRef<HTMLButtonElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  useLiquidGlass(barRef);
  useLiquidGlass(menuRef);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenuOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const links = nav.map(({ id, label }) => {
    const active = sectionInView === id;
    return (
      <li key={id}>
        <Link
          href={`/#${id}`}
          aria-current={active ? "location" : undefined}
          onClick={() => setMenuOpen(false)}
          data-blobity-radius="12"
          className="flex h-11 items-center px-4 text-fg transition-colors duration-150 hover:text-sand lg:px-5"
        >
          <span className="nav-line" data-active={active}>
            {label}
          </span>
        </Link>
      </li>
    );
  });

  return (
    <header
      data-scroll={last.scroll}
      className="fixed inset-x-0 top-0 z-20 pt-3 sm:pt-5"
    >
      <div className="shell relative">
        <div
          ref={barRef}
          className="glass relative flex h-16 items-center justify-between rounded-card pl-7 pr-3"
        >
          <Link
            href="/#home"
            className="font-display text-lg font-bold tracking-tight"
          >
            Console
          </Link>

          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex gap-1">{links}</ul>
          </nav>

          <SocialLinks className="hidden md:flex" />

          <button
            ref={toggleRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
            className="flex size-11 items-center justify-center rounded-xl text-2xl md:hidden"
          >
            {menuOpen ? <PiX aria-hidden /> : <PiList aria-hidden />}
          </button>
        </div>

        <div
          ref={menuRef}
          id="mobile-menu"
          className={`glass absolute inset-x-5 top-full mt-2 origin-top rounded-card p-3 transition-[opacity,transform,visibility] duration-200 ease-out motion-reduce:transform-none sm:inset-x-8 md:hidden ${
            menuOpen
              ? "visible scale-100 opacity-100"
              : "invisible scale-[0.97] opacity-0"
          }`}
        >
          <nav aria-label="Mobile">
            <ul className="flex flex-col gap-1 text-lg">{links}</ul>
          </nav>
          <SocialLinks className="mt-3 justify-between border-t border-white/15 px-1 pt-3" />
        </div>
      </div>
    </header>
  );
}
