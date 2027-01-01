"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";

export default function TechSlider({ children }: { children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const offset = useRef(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => setPaused(motion.matches);
    change();
    motion.addEventListener("change", change);
    return () => motion.removeEventListener("change", change);
  }, []);

  useEffect(() => {
    const row = track.current!;
    const viewport = row.parentElement!;
    const sequence = row.firstElementChild!;
    let width = 0;
    let frame = 0;
    let previous = 0;
    let visible = false;
    let hovering = false;
    let dragX: number | null = null;

    function move(distance: number) {
      if (!width) return;
      offset.current = ((offset.current + distance) % width + width) % width;
      row.style.transform = "translate3d(" + -offset.current + "px,0,0)";
    }

    function animate(now: number) {
      if (previous) move(Math.min(now - previous, 50) * 0.046);
      previous = now;
      frame = requestAnimationFrame(animate);
    }

    function sync() {
      cancelAnimationFrame(frame);
      previous = 0;
      if (visible && !paused && !hovering && dragX === null) frame = requestAnimationFrame(animate);
    }

    const resize = new ResizeObserver(() => {
      width = sequence.getBoundingClientRect().width;
      move(0);
    });
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    resize.observe(sequence);
    visibility.observe(viewport);

    function enter(e: PointerEvent) { hovering = e.pointerType === "mouse"; sync(); }
    function leave() { hovering = false; sync(); }
    function start(e: PointerEvent) {
      if (!e.isPrimary || e.button !== 0) return;
      viewport.setPointerCapture(e.pointerId);
      dragX = e.clientX;
      sync();
    }
    function drag(e: PointerEvent) {
      if (dragX === null || !e.isPrimary) return;
      move(dragX - e.clientX);
      dragX = e.clientX;
    }
    function end() { dragX = null; sync(); }
    function key(e: KeyboardEvent) {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      move(e.key === "ArrowLeft" ? -160 : 160);
    }
    const controller = new AbortController();
    const options = {signal:controller.signal};
    viewport.addEventListener("pointerenter", enter, options);
    viewport.addEventListener("pointerleave", leave, options);
    viewport.addEventListener("pointerdown", start, options);
    viewport.addEventListener("pointermove", drag, options);
    viewport.addEventListener("lostpointercapture", end, options);
    viewport.addEventListener("keydown", key, options);
    return () => {
      controller.abort();
      resize.disconnect();
      visibility.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [paused]);

  return (
    <div className="toolbelt">
      <div className="slider" role="region" aria-label="Technologies. Drag or use arrow keys to browse." tabIndex={0}>
        <div className="track" ref={track}>
          {[0,1,2].map(i => <div className="logos" key={i} aria-hidden={i !== 0}>{children}</div>)}
        </div>
      </div>
      <button className="pause" aria-label={paused ? "Play skills slider" : "Pause skills slider"} onClick={() => setPaused(!paused)}>
        {paused ? <Play size={16}/> : <Pause size={16}/>}
      </button>
    </div>
  );
}
