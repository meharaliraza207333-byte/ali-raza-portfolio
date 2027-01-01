"use client";

import { useRef, useState } from "react";
import {
  ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, LayoutGrid, List,
  Maximize2, Monitor, PanelsTopLeft, Smartphone, X,
} from "lucide-react";
import { categories, earlierWork, github, projects, type Category } from "./projects";
import Showcase, { ProjectArt, useSwipe } from "./showcase";

export default function Work() {
  const [filter, setFilter] = useState<Category>("All");
  const [layout, setLayout] = useState<"showcase" | "grid" | "list">("showcase");
  const list = layout === "list";
  const [more, setMore] = useState(false);
  const [index, setIndex] = useState(0);
  const [mobile, setMobile] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const swipe = useSwipe(change);

  const matches = projects.filter(p => filter === "All" || p.category === filter);
  const visible = list || more ? matches : matches.slice(0, 6);
  const active = matches[index] ?? matches[0];
  const isApp = active.category === "Apps & Games";

  function openPreview(i: number) {
    setIndex(i);
    setMobile(false);
    dialog.current?.showModal();
  }

  function change(step: number) {
    setIndex(i => (i + step + matches.length) % matches.length);
  }

  return (
    <section className="wrap block" id="work">
      <div className="section-head">
        <div><div className="label">Portfolio</div><h2>Selected <em>work.</em></h2></div>
        <div className="views" role="group" aria-label="Project layout">
          <button aria-label="Showcase view" title="Showcase view" aria-pressed={layout === "showcase"} onClick={() => setLayout("showcase")}><PanelsTopLeft /></button>
          <button aria-label="Grid view" title="Grid view" aria-pressed={layout === "grid"} onClick={() => setLayout("grid")}><LayoutGrid /></button>
          <button aria-label="List view" title="List view" aria-pressed={list} onClick={() => setLayout("list")}><List /></button>
        </div>
      </div>
      <div role="group" aria-label="Filter projects" className="filters">
        {categories.map(f => (
          <button key={f} aria-pressed={filter === f} onClick={() => {
            setFilter(f);
            setIndex(0);
          }}>{f} <span>{f === "All" ? projects.length : projects.filter(p => p.category === f).length}</span></button>
        ))}
      </div>
      {layout === "showcase" ?
        <Showcase key={filter} items={matches} index={index} select={setIndex} preview={openPreview} /> :
        <div className={list ? "project-list" : "projects"} key={filter + list}>
        {visible.map((p, i) => (
          <article className="project" key={p.image}>
            <button className="preview" aria-label={"Preview " + p.name} aria-haspopup="dialog" onClick={() => openPreview(i)}>
              <ProjectArt project={p} />
              <span className="peek"><Maximize2 size={17} /><span>Quick view</span></span>
            </button>
            <div className="project-title">
              <div>
                <small><b>{p.category}</b><span>{p.type}</span></small>
                <h3><button aria-haspopup="dialog" onClick={() => openPreview(i)}>{p.name}</button></h3>
              </div>
              <a href={p.href} target="_blank" rel="noreferrer" aria-label={"Open " + p.name} title="Open live project"><ArrowUpRight /></a>
            </div>
            {!list && <p>{p.description}</p>}
          </article>
        ))}
      </div>}
      <div className="work-footer">
        {layout === "showcase" && <button className="btn" onClick={() => {
          setMore(true);
          setLayout("grid");
          document.getElementById("work")?.scrollIntoView();
        }}><LayoutGrid /> View {filter === "All" ? "all " + projects.length + " projects" : "as grid"}</button>}
        {layout === "grid" && matches.length > 6 && <button className="btn" aria-expanded={more} onClick={() => {
          if (more) document.getElementById("work")?.scrollIntoView();
          setMore(!more);
        }}>{more ? "Show less" : "View all " + projects.length + " projects"} <ChevronDown /></button>}
        <a className="link" href={github} target="_blank" rel="noreferrer">More on GitHub <ArrowUpRight /></a>
      </div>
      {filter === "All" && <details className="archive">
        <summary>Earlier projects <ChevronDown size={18} /></summary>
        {earlierWork.map(p => <a key={p.name} href={p.href} target="_blank" rel="noreferrer">
          {p.name}<span>{p.type}</span><ArrowUpRight size={18} /></a>)}
      </details>}
      <dialog ref={dialog} aria-labelledby="project-name" className="viewer"
        onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}
        onKeyDown={e => {
          if (e.key === "ArrowRight") change(1);
          if (e.key === "ArrowLeft") change(-1);
        }}>
        <div className="viewer-body">
          <div className="viewer-bar">
            <span>{String(index + 1).padStart(2, "0")} / {String(matches.length).padStart(2, "0")}</span>
            {!isApp && <div className="views" role="group" aria-label="Device preview">
              <button aria-label="Desktop preview" aria-pressed={!mobile} onClick={() => setMobile(false)}><Monitor /> Desktop</button>
              <button aria-label="Mobile preview" aria-pressed={mobile} onClick={() => setMobile(true)}><Smartphone /> Mobile</button>
            </div>}
            <button aria-label="Close preview" onClick={() => dialog.current?.close()}><X /></button>
          </div>
          <div className="viewer-art" {...swipe}>
            <ProjectArt key={active.image + mobile} project={active} mobile={mobile} />
          </div>
          <div className="viewer-info" aria-live="polite">
            <small>{active.category} · {active.type}</small>
            <h3 id="project-name">{active.name}</h3>
            <p>{active.description}</p>
          </div>
          <div className="viewer-actions">
            {matches.length > 1 && <>
              <button aria-label="Previous project" onClick={() => change(-1)}><ArrowLeft /></button>
              <button aria-label="Next project" onClick={() => change(1)}><ArrowRight /></button>
            </>}
            <a className="btn primary" target="_blank" rel="noreferrer" href={active.href}>
              {isApp ? "Google Play" : "Visit website"} <ArrowUpRight />
            </a>
          </div>
        </div>
      </dialog>
    </section>
  );
}
