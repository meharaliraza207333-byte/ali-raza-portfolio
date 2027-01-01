"use client";

import { useEffect, useRef, useState, type TouchEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, Pause, Play } from "lucide-react";
import { basePath, type Project } from "./projects";

const num = (value: number) => String(value).padStart(2, "0");

export function ProjectArt({ project, mobile = false }: { project: Project; mobile?: boolean }) {
  if (project.category === "Apps & Games") {
    return (
      <span className={"app-shots " + project.image}>
        {[0, 1, 2].map(i => <img key={i} src={basePath + "/work/" + project.image + i + ".webp"}
          loading="lazy" alt={project.name + " screen " + (i + 1)} />)}
      </span>
    );
  }
  return <img className={mobile ? "phone-shot" : "site-shot"} loading="lazy"
    src={basePath + "/work/" + project.image + (mobile ? "-mobile" : "") + ".webp"}
    alt={project.name + (mobile ? " on mobile" : " on desktop")} />;
}

export function useSwipe(change: (step: number) => void) {
  const start = useRef<{x: number; y: number} | null>(null);
  return {
    onTouchStart(event: TouchEvent) {
      const finger = event.touches[0];
      start.current = event.touches.length === 1 ? {x: finger.clientX, y: finger.clientY} : null;
    },
    onTouchCancel() { start.current = null; },
    onTouchEnd(event: TouchEvent) {
      if (!start.current) return;
      const finger = event.changedTouches[0];
      const dx = finger.clientX - start.current.x;
      const dy = finger.clientY - start.current.y;
      start.current = null;
      if (Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(dy) * 1.5) change(dx < 0 ? 1 : -1);
    },
  };
}

function Mockup({ project }: { project: Project }) {
  if (project.category === "Apps & Games") return <ProjectArt project={project} />;
  return (
    <>
      <span className="browser-frame">
        <span className="address"><i />{new URL(project.href).hostname.replace(/^www\./, "")}</span>
        <ProjectArt project={project} />
      </span>
      <span className="handset"><ProjectArt project={project} mobile /></span>
    </>
  );
}

type ShowcaseProps = {
  items: Project[];
  index: number;
  select: (i: number) => void;
  preview: (i: number) => void;
};

export default function Showcase({ items, index, select, preview }: ShowcaseProps) {
  const [playing, setPlaying] = useState(false);
  const [inView, setInView] = useState(false);
  const section = useRef<HTMLDivElement>(null);
  const reel = useRef<HTMLDivElement>(null);
  const project = items[index];
  const count = items.length;

  function jump(i: number) {
    setPlaying(false);
    select((i + count) % count);
  }
  const swipe = useSwipe(step => jump(index + step));

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(section.current!);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !inView) return;
    const timer = window.setTimeout(() => select((index + 1) % count), 6500);
    return () => window.clearTimeout(timer);
  }, [playing, inView, count, index, select]);

  useEffect(() => {
    const strip = reel.current;
    if (!strip) return;
    const selected = strip.children[index] as HTMLElement;
    strip.scrollTo({
      left: selected.offsetLeft - (strip.clientWidth - selected.clientWidth) / 2,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }, [index]);

  return (
    <div className="showcase" ref={section} role="region" aria-label="Project showcase" aria-roledescription="carousel"
      onKeyDown={e => {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        e.preventDefault();
        jump(index + (e.key === "ArrowRight" ? 1 : -1));
      }}>
      <div className="feature" {...swipe}>
        <button className="studio" data-project={project.image} aria-label={"Preview " + project.name} aria-haspopup="dialog"
          onClick={() => {setPlaying(false); preview(index);}}>
          <span className="device-set" key={project.image}><Mockup project={project} /></span>
          <span className="zoom"><Maximize2 size={17} /></span>
        </button>
        <div className="feature-side">
          <div className="feature-stack" aria-live={playing ? "off" : "polite"}>
            {items.map((item, i) => (
              <div className="feature-copy" key={item.image} aria-hidden={index !== i} inert={index !== i}>
                <div className="feature-kind"><b>{item.category}</b>{item.type}</div>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <a className="btn" href={item.href} target="_blank" rel="noreferrer" onFocus={() => setPlaying(false)}>
                  {item.category === "Apps & Games" ? "View on Google Play" : "Visit website"} <ArrowUpRight />
                </a>
              </div>
            ))}
          </div>
          {count > 1 && <div className="feature-controls">
            <button aria-label="Previous project" onClick={() => jump(index - 1)}><ArrowLeft /></button>
            <button aria-label="Next project" onClick={() => jump(index + 1)}><ArrowRight /></button>
            <span className="position"><b>{num(index + 1)}</b> / {num(count)}</span>
            <span className="meter" aria-hidden="true"><i style={{width: ((index + 1) / count) * 100 + "%"}} /></span>
            <button aria-label={playing ? "Pause slideshow" : "Play slideshow"} onClick={() => setPlaying(!playing)}>
              {playing ? <Pause /> : <Play />}
            </button>
          </div>}
        </div>
      </div>
      {count > 1 && <div className="reel" ref={reel} role="group" aria-label="Choose project">
        {items.map((p,i) => (
          <button key={p.image} onClick={() => jump(i)} aria-pressed={index === i} title={p.name}
            aria-label={"Show " + p.name}>
            <ProjectArt project={p} />
          </button>
        ))}
      </div>}
    </div>
  );
}
