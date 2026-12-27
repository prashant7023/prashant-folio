"use client";
import { useEffect, type RefObject } from "react";

const SVG = "http://www.w3.org/2000/svg";
let nextId = 0;

/**
 * Draws a map that tells the browser how far to bend each pixel of the
 * backdrop: nothing in the middle, more and more towards the rounded edge.
 * Red moves pixels sideways, green moves them up and down, 128 means "stay".
 */
function drawLensMap(width: number, height: number, radius: number, rim: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const image = ctx.createImageData(width, height);
  const cornerX = width / 2 - radius;
  const cornerY = height / 2 - radius;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const dx = x + 0.5 - width / 2;
      const dy = y + 0.5 - height / 2;
      const overX = Math.abs(dx) - cornerX;
      const overY = Math.abs(dy) - cornerY;

      // Direction to the nearest edge, and how deep inside it this pixel is.
      let nx = 0;
      let ny = 0;
      let depth: number;
      if (overX > 0 && overY > 0) {
        const length = Math.hypot(overX, overY);
        nx = overX / length;
        ny = overY / length;
        depth = radius - length;
      } else if (overX > overY) {
        nx = 1;
        depth = radius - overX;
      } else {
        ny = 1;
        depth = radius - overY;
      }

      // Pixels past the corner keep the full bend, or its edge looks jagged.
      const near = Math.min(1, Math.max(0, 1 - depth / rim));
      const bend = near * near * 127;
      const i = (y * width + x) * 4;
      image.data[i] = 128 - Math.sign(dx) * nx * bend;
      image.data[i + 1] = 128 - Math.sign(dy) * ny * bend;
      image.data[i + 2] = 128;
      image.data[i + 3] = 255;
    }
  }

  ctx.putImageData(image, 0, 0);
  return canvas.toDataURL();
}

/**
 * Bends one colour on its own. Each colour bends by a slightly different
 * amount, which leaves the thin rainbow fringe real glass has at its edge.
 */
const bendChannel = (name: string, matrix: string, scale: number) => `
  <feDisplacementMap in="soft" in2="lens" scale="${scale}" xChannelSelector="R" yChannelSelector="G" result="${name}Bent" />
  <feColorMatrix in="${name}Bent" type="matrix" values="${matrix}" result="${name}" />`;

/**
 * iOS-style liquid glass. Page content bends around the element's edges
 * instead of only being blurred.
 *
 * Only Chromium browsers can bend a backdrop. Elsewhere this does nothing and
 * the element keeps the clear glass from `.glass` in globals.css.
 */
export default function useLiquidGlass(
  ref: RefObject<HTMLElement>,
  { rim = 26, strength = 72, blur = 2.5 } = {}
) {
  useEffect(() => {
    const el = ref.current;
    const supported =
      "userAgentData" in navigator &&
      !window.matchMedia("(prefers-reduced-transparency: reduce)").matches;
    if (!el || !supported) return;

    const id = `liquid-glass-${nextId++}`;
    const svg = document.createElementNS(SVG, "svg");
    svg.setAttribute("aria-hidden", "true");
    svg.style.cssText = "position:absolute;width:0;height:0;pointer-events:none";
    svg.innerHTML = `
      <filter id="${id}" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
        <feImage x="0" y="0" preserveAspectRatio="none" result="lens" />
        <feGaussianBlur in="SourceGraphic" stdDeviation="${blur}" result="soft" />
        ${bendChannel("red", "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0", strength)}
        ${bendChannel("green", "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0", strength * 0.95)}
        ${bendChannel("blue", "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0", strength * 0.9)}
        <feBlend in="red" in2="green" mode="screen" result="redGreen" />
        <feBlend in="redGreen" in2="blue" mode="screen" />
      </filter>`;
    document.body.appendChild(svg);
    const lens = svg.querySelector("feImage")!;

    let stopped = false;
    let timer: ReturnType<typeof setTimeout>;

    const update = async () => {
      const width = el.offsetWidth;
      const height = el.offsetHeight;
      if (!width || !height) return;

      const radius = Math.min(
        parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0,
        width / 2,
        height / 2
      );
      const map = drawLensMap(width, height, radius, rim);
      if (!map) return;

      // Wait for the image, or the backdrop jumps for a frame.
      const image = new Image();
      image.src = map;
      await image.decode().catch(() => {});
      if (stopped) return;

      lens.setAttribute("width", String(width));
      lens.setAttribute("height", String(height));
      lens.setAttribute("href", map);
      el.style.setProperty("--lens", `url(#${id})`);
      el.dataset.liquid = "";
    };

    const observer = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(update, 120);
    });
    observer.observe(el);

    return () => {
      stopped = true;
      clearTimeout(timer);
      observer.disconnect();
      el.style.removeProperty("--lens");
      delete el.dataset.liquid;
      svg.remove();
    };
  }, [ref, rim, strength, blur]);
}
