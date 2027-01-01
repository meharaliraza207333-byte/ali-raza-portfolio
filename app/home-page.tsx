"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode, type PointerEvent } from "react";
import {
  ArrowDownRight, ArrowUp, ArrowUpRight, Check, CodeXml, Copy,
  Database, Download, Globe, LayoutTemplate, Mail, MapPin, Menu, Moon,
  Plus, ShoppingBag, Sun, X,
} from "lucide-react";
import { siGithub, siWhatsapp } from "simple-icons";
import { basePath, cv, email, github, linkedin, whatsapp } from "./projects";
import Work from "./work";
import ContactForm from "./contact-form";

const navigation = ["Home", "Work", "Services", "About", "Contact"];
const services = [
  [CodeXml, "Full stack development", "I build websites and web apps in React and Next.js, from responsive pages to sign-in, dashboards and deployment."],
  [LayoutTemplate, "UI & UX design", "I map out the steps visitors need to take, then design layouts, forms and interactions that work on phones and desktops."],
  [Database, "Backend & APIs", "I use PHP, Laravel and MySQL to build APIs, organize records and control which parts of an app each user can access."],
  [ShoppingBag, "WordPress & Shopify", "I create WordPress sites and build Shopify and WooCommerce stores with custom product pages, checkout and editing tools for your team."],
] as const;

function Brand() {
  return (
    <a className="brand" href="#home" aria-label="Ali Raza home">
      <svg viewBox="0 0 54 34" aria-hidden="true">
        <path fill="currentColor" d="M0 32 17 2h8l6 30h-8l-4-21L9 32Z"/>
        <path fill="var(--accent)" d="M28 2h13c14 0 15 16 3 20l8 10h-10L31 16h9c6 0 7-7 1-7H29Z"/>
      </svg>
      <span>Ali Raza<span className="accent">.</span></span>
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Home");
  const [light, setLight] = useState(true);

  useEffect(() => {
    setLight(document.documentElement.dataset.theme !== "dark");
    const sections = navigation.map(item => document.getElementById(item.toLowerCase()));
    function update() {
      let current = navigation[0];
      sections.forEach((section, index) => {
        if (section && section.getBoundingClientRect().top < innerHeight * 0.35) current = navigation[index];
      });
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 3) current = "Contact";
      setActive(current);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("keydown", escape);
    };
  }, []);

  function toggleTheme() {
    const next = light ? "dark" : "light";
    setLight(!light);
    if (next === "dark") document.documentElement.dataset.theme = "dark";
    else delete document.documentElement.dataset.theme;
    try { localStorage.setItem("portfolio-theme", next); } catch {}
  }

  return (
    <header onClick={event => { if ((event.target as HTMLElement).closest("a")) setOpen(false); }}>
      <div className="wrap header-row">
        <Brand />
        <nav id="navigation" aria-label="Main navigation" className={open ? "open" : ""}>
          {navigation.map(item => <a key={item} href={"#" + item.toLowerCase()}
            aria-current={active === item ? "location" : undefined}>{item}</a>)}
        </nav>
        <div className="utilities">
          <button onClick={toggleTheme} aria-label={light ? "Switch to dark mode" : "Switch to light mode"} className="theme">
            <Sun size={21} /><Moon size={21} />
          </button>
          <a className="btn talk" href="#contact">Let’s talk <ArrowUpRight /></a>
          <button className="menu" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}
            aria-controls="navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      {open && <div className="scrim" aria-hidden="true" onClick={() => setOpen(false)} />}
    </header>
  );
}

function Socials() {
  return (
    <div className="socials">
      <a href={github} aria-label="GitHub" target="_blank" rel="noreferrer"><svg viewBox="0 0 24 24"><path d={siGithub.path} /></svg></a>
      <a href={linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer">
        <svg viewBox="0 0 24 24"><path fillRule="evenodd" d="M3 1h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2Zm1.4 8.2v10.3h3.2V9.2ZM6 4a1.86 1.86 0 1 0 0 3.72A1.86 1.86 0 0 0 6 4Zm4 5.2v10.3h3.2v-5.1c0-1.5.3-2.7 1.95-2.7 1.7 0 1.7 1.5 1.7 2.8v5H20v-5.7C20 10.9 19.4 9 16.2 9c-1.5 0-2.6.8-3.1 1.6V9.2Z"/></svg>
      </a>
      <a href={whatsapp} aria-label="WhatsApp" target="_blank" rel="noreferrer"><svg viewBox="0 0 24 24"><path d={siWhatsapp.path} /></svg></a>
      <a href={"mailto:" + email} aria-label="Email Ali"><Mail /></a>
    </div>
  );
}

function Hero() {
  function moveArt(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty("--offset-y", (-y * 16) + "px");
    event.currentTarget.style.setProperty("--offset-x", (x * 20) + "px");
  }

  return (
    <section className="hero" id="home" onPointerMove={moveArt}
      onPointerLeave={e => {
        e.currentTarget.style.removeProperty("--offset-y");
        e.currentTarget.style.removeProperty("--offset-x");
      }}>
      <div className="wrap hero-inner">
        <div className="intro">
          <div className="status"><i />Available for work</div>
          <h1>Full Stack<br /><em>Developer<span>.</span></em></h1>
          <p>I’m <strong>Ali Raza</strong>. I build custom websites, online stores and web apps with React, Next.js and PHP.</p>
          <div className="actions">
            <a className="btn primary" href="#work">View my work <ArrowDownRight /></a>
            <a className="btn" href={cv} download="Ali-Raza-CV.pdf"><Download /> Download CV</a>
          </div>
          <div className="connections">
            <Socials />
            <span className="location"><MapPin size={16} /> Lahore, Pakistan</span>
          </div>
        </div>
        <div className="art" aria-hidden="true">
          <div className="photo-stage">
            <div className="photo-disc" />
            <Image className="cutout" src={basePath + "/ali-portrait.png"} width={1349} height={1166} preload
              sizes="(max-width: 760px) 90vw, (max-width: 1440px) 45vw, 650px" alt="" />
          </div>
          <div className="signature">
            Ali Raza
            <svg viewBox="0 0 108 72" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 4c3 34 51 45 58 21 5-20-25-18-24 4 1 26 40 38 59 28m-14-8 15 7-13 11" />
            </svg>
          </div>
          <svg className="rays" viewBox="0 0 80 78" stroke="currentColor" strokeWidth="6" strokeLinecap="round" fill="none">
            <path d="M10 44Q17 27 18 9m8 40q13-14 27-22M36 63q17-5 33-3" />
          </svg>
          <svg className="burst" viewBox="0 0 96 96" fill="none" stroke="currentColor" strokeWidth="10">
            {[0, 30, 60, 90, 120, 150].map(d => <path key={d} d="M48 0v96" transform={"rotate(" + d + " 48 48)"} />)}
          </svg>
          <span className="code-stamp"><CodeXml /></span>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const [selected, setSelected] = useState<number | null>(0);
  return (
    <section className="band" id="services">
      <div className="block wrap split">
        <div><div className="label">Services</div><h2>What I do<span>.</span></h2>
          <a className="link" href="#contact">Discuss a project <ArrowDownRight /></a>
        </div>
        <div>
          {services.map(([Icon, name, description], i) =>
            <div className="service" key={name}>
              <h3><button aria-expanded={selected === i} aria-controls={"service-" + i}
                onClick={() => setSelected(selected === i ? null : i)}>
                <Icon aria-hidden="true" />{name}<Plus />
              </button></h3>
              <div id={"service-" + i} aria-hidden={selected !== i}><p>{description}</p></div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="block wrap split" id="about">
      <div className="portrait"><img loading="lazy" src={basePath + "/Assets/img/ali-raza-logo.png"} alt="Ali Raza" /></div>
      <div>
        <div className="label">About me</div>
        <h2>I’m Ali Raza<span>.</span></h2>
        <p>I’m a full stack developer based in Lahore, Pakistan, and an ADSE student at Aptech. I enjoy working on both sides of a product, from the first screen a visitor sees to the database behind it.</p>
        <p>I use React, Next.js and TypeScript for interfaces, and PHP, Laravel and MySQL for the backend. For businesses that want to manage their own content or store, I also build with WordPress, Shopify and WooCommerce.</p>
        <a className="link" href={cv} target="_blank" rel="noreferrer">View my résumé <ArrowUpRight /></a>
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch { window.location.href = "mailto:" + email; }
  }
  return (
    <section className="band" id="contact">
      <div className="block wrap split">
        <div>
          <div className="label">Get in touch</div>
          <h2>Let’s talk<span>.</span></h2>
          <p>Have a project in mind? I’m open to freelance work, full stack roles and remote collaborations.</p>
          <div className="direct">
            <a href={"mailto:" + email}><Mail />{email}</a>
            <button onClick={copyEmail} aria-label={copied ? "Email copied" : "Copy email"}>{copied ? <Check /> : <Copy />}</button>
          </div>
          <a className="phone" href={whatsapp} target="_blank" rel="noreferrer">
            <svg viewBox="0 0 24 24"><path d={siWhatsapp.path} /></svg>+92 328 1132589
          </a>
          <span className="location"><Globe size={18} /> Lahore, Pakistan · UTC+5</span>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}

function WhatsAppShortcut() {
  const link = useRef<HTMLAnchorElement>(null);
  const [overForm, setOverForm] = useState(false);

  useEffect(() => {
    const button = link.current;
    const form = document.querySelector("#contact form");
    if (!button || !form) return;

    // Only hide the shortcut when it would cover the contact form.
    let observer: IntersectionObserver;
    const observe = () => {
      observer?.disconnect();
      const { top, left } = button.getBoundingClientRect();
      observer = new IntersectionObserver(([entry]) => setOverForm(entry.isIntersecting), {
        rootMargin: `-${top}px 0px 0px -${left}px`,
      });
      observer.observe(form);
    };
    observe();
    window.addEventListener("resize", observe);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", observe);
    };
  }, []);

  return (
    <a ref={link} className="whatsapp-float" style={{ visibility: overForm ? "hidden" : "visible" }}
      href={whatsapp} target="_blank" rel="noopener noreferrer"
      aria-label="Chat with Ali on WhatsApp" title="Chat with Ali on WhatsApp">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d={siWhatsapp.path} /></svg>
    </a>
  );
}

export default function HomePage({children}: {children: ReactNode}) {
  return (
    <>
      <Header />
      <main>
        <Hero />
        {children}
        <Work />
        <Services />
        <About />
        <Contact />
      </main>
      <footer className="wrap"><Brand /><span>© {new Date().getFullYear()} Ali Raza</span><Socials />
        <a href="#home" className="top" aria-label="Back to top"><ArrowUp /></a>
      </footer>
      <WhatsAppShortcut />
    </>
  );
}
