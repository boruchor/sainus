"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import styles from "./WaterCanvas.module.css";

export type WaterHandle = {
  /** Disturb the surface at viewport coordinates. */
  drop: (clientX: number, clientY: number, strength?: number, radius?: number) => void;
};

const DAMPING = 0.986;

// palette, matches the brand tokens
const BASE = [24, 34, 138];
const DEEP = [10, 15, 66];
const LIGHT = [169, 205, 242];

const WaterCanvas = forwardRef<WaterHandle>(function WaterCanvas(_, handleRef) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const api = useRef<WaterHandle["drop"]>(() => {});

  useImperativeHandle(handleRef, () => ({ drop: (x, y, s, r) => api.current(x, y, s, r) }), []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    let cell = 5;
    let cur = new Float32Array(0);
    let prev = new Float32Array(0);
    let image: ImageData;
    let pixels: Uint32Array;
    let sinX = new Float32Array(0);
    let sinY = new Float32Array(0);
    let sinD = new Float32Array(0);
    let raf = 0;
    let running = false;
    let visible = true;
    let nextIdle = 0;

    const pack = (r: number, g: number, b: number) => (255 << 24) | (b << 16) | (g << 8) | r;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      cell = rect.width > 1500 ? 5 : rect.width > 900 ? 4 : 3;
      w = Math.max(40, Math.floor(rect.width / cell));
      h = Math.max(40, Math.floor(rect.height / cell));
      canvas.width = w;
      canvas.height = h;
      cur = new Float32Array(w * h);
      prev = new Float32Array(w * h);
      image = ctx.createImageData(w, h);
      pixels = new Uint32Array(image.data.buffer);
      sinX = new Float32Array(w);
      sinY = new Float32Array(h);
      sinD = new Float32Array(w + h);
    };

    const disturb = (clientX: number, clientY: number, strength = 140, radius = 2) => {
      const rect = canvas.getBoundingClientRect();
      const gx = Math.floor(((clientX - rect.left) / rect.width) * w);
      const gy = Math.floor(((clientY - rect.top) / rect.height) * h);
      for (let y = -radius; y <= radius; y++) {
        for (let x = -radius; x <= radius; x++) {
          const px = gx + x;
          const py = gy + y;
          if (px < 1 || py < 1 || px >= w - 1 || py >= h - 1) continue;
          const d = Math.sqrt(x * x + y * y);
          if (d > radius) continue;
          cur[py * w + px] -= strength * (1 - d / (radius + 0.5));
        }
      }
      kick();
    };
    api.current = disturb;

    const step = () => {
      for (let y = 1; y < h - 1; y++) {
        let i = y * w + 1;
        for (let x = 1; x < w - 1; x++, i++) {
          const v = (cur[i - 1] + cur[i + 1] + cur[i - w] + cur[i + w]) * 0.5 - prev[i];
          prev[i] = v * DAMPING;
        }
      }
      const t = cur;
      cur = prev;
      prev = t;
    };

    const render = (time: number) => {
      const t = time * 0.00032;
      for (let x = 0; x < w; x++) sinX[x] = Math.sin(x * 0.085 + t * 2.1);
      for (let y = 0; y < h; y++) sinY[y] = Math.sin(y * 0.07 - t * 1.6);
      for (let d = 0; d < w + h; d++) sinD[d] = Math.sin(d * 0.045 + t * 1.2);

      for (let y = 0; y < h; y++) {
        const row = y * w;
        for (let x = 0; x < w; x++) {
          const i = row + x;
          let s = (sinX[x] + sinY[y] + sinD[x + y]) * 0.045;
          if (x > 0 && x < w - 1 && y > 0 && y < h - 1) {
            const dx = cur[i + 1] - cur[i - 1];
            const dy = cur[i + w] - cur[i - w];
            s += (dx + dy) * 0.016;
          }
          let r: number;
          let g: number;
          let b: number;
          if (s >= 0) {
            const k = Math.min(s, 1) * 0.85;
            r = BASE[0] + (LIGHT[0] - BASE[0]) * k;
            g = BASE[1] + (LIGHT[1] - BASE[1]) * k;
            b = BASE[2] + (LIGHT[2] - BASE[2]) * k;
          } else {
            const k = Math.min(-s, 1) * 0.7;
            r = BASE[0] + (DEEP[0] - BASE[0]) * k;
            g = BASE[1] + (DEEP[1] - BASE[1]) * k;
            b = BASE[2] + (DEEP[2] - BASE[2]) * k;
          }
          pixels[i] = pack(r | 0, g | 0, b | 0);
        }
      }
      ctx.putImageData(image, 0, 0);
    };

    const frame = (time: number) => {
      if (!visible) {
        running = false;
        return;
      }
      if (time > nextIdle) {
        const rect = canvas.getBoundingClientRect();
        disturb(
          rect.left + Math.random() * rect.width,
          rect.top + Math.random() * rect.height,
          60 + Math.random() * 90,
          2,
        );
        nextIdle = time + 1500 + Math.random() * 2200;
      }
      step();
      render(time);
      raf = requestAnimationFrame(frame);
    };

    function kick() {
      if (running || reduce || !visible) return;
      running = true;
      raf = requestAnimationFrame(frame);
    }

    resize();
    if (reduce) {
      disturb(canvas.getBoundingClientRect().width * 0.7, canvas.getBoundingClientRect().height * 0.4, 160, 3);
      for (let i = 0; i < 40; i++) step();
      render(0);
    } else {
      render(0);
      kick();
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) kick();
      },
      { threshold: 0 },
    );
    io.observe(canvas);

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        resize();
        render(performance.now());
      }, 150);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", onResize);
      window.clearTimeout(resizeTimer);
      api.current = () => {};
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />;
});

export default WaterCanvas;
