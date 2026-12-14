"use client";

import { useEffect, useState } from "react";

const projects = [
  { title: "Ecommerce Store", category: "Frontend", type: "E-commerce", description: "A responsive shopping experience with clear product discovery and a friction-free path to purchase.", stack: ["JavaScript", "CSS", "Responsive UI"], href: "https://ecommrence-site.vercel.app/", image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1100&q=85", art: "art-shop" },
  { title: "PackagingHype", category: "WordPress", type: "Commerce website", description: "A custom packaging website with a product-led layout and a simple quote-request journey.", stack: ["WordPress", "WooCommerce", "Elementor"], href: "https://packaginghype.com/", image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=1100&q=85", art: "art-packaging" },
  { title: "Healthcare Management", category: "Full stack", type: "Web application", description: "A healthcare platform with authenticated dashboards, role-based access and structured records.", stack: ["PHP", "Laravel", "MySQL"], href: "https://github.com/meharaliraza207333-byte", image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1100&q=85", art: "art-health" },
  { title: "Word Connect", category: "Mobile", type: "Android game", description: "A word puzzle game made for quick, satisfying rounds on mobile.", stack: ["Android", "Game UI", "Google Play"], href: "https://play.google.com/store/apps/details?id=com.wordgame.wordconnect.puzzle", image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1100&q=85", art: "art-game" },
];

const filters = ["All work", "Frontend", "WordPress", "Full stack", "Mobile"];
const skills = ["React", "Next.js", "JavaScript", "TypeScript", "PHP", "Laravel", "WordPress", "MySQL", "UI / UX"];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d={diagonal ? "M5 15 15 5M6 5h9v9" : "M3 10h13M10 4l6 6-6 6"} /></svg>;
}

function Mark() { return <span className="brand-mark" aria-hidden="true">AR<span>.</span></span>; }

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All work");
  const [theme, setTheme] = useState("light");
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
    const saved = window.localStorage.getItem("portfolio-theme");
    const initial = saved === "dark" ? "dark" : "light";
    setTheme(initial);
    document.documentElement.dataset.theme = initial;
    const nodes = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    window.localStorage.setItem("portfolio-theme", next);
  };
  const visibleProjects = projects.filter((project) => activeFilter === "All work" || project.category === activeFilter);
  const closeMenu = () => setMenuOpen(false);

  return <main>
    <header className="site-header"><div className="header-inner">
      <a className="brand" href="#home" aria-label="Ali Raza, home"><Mark /><span>Ali Raza</span></a>
      <button className={`mobile-menu-button${menuOpen ? " menu-active" : ""}`} type="button" aria-expanded={menuOpen} aria-label={menuOpen ? "Close navigation" : "Open navigation"} onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button>
      <nav className={`main-nav${menuOpen ? " nav-open" : ""}`} aria-label="Main navigation">
        <a href="#work" onClick={closeMenu}>Work</a><a href="#about" onClick={closeMenu}>About</a><a href="#services" onClick={closeMenu}>Services</a><a href="#contact" onClick={closeMenu}>Contact</a>
        <button className="theme-button" type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}>{theme === "light" ? "◐" : "☼"}</button>
        <a className="nav-cta" href="#contact" onClick={closeMenu}>Let&apos;s talk <Arrow diagonal /></a>
      </nav>
    </div></header>

    <section className="hero section-wrap" id="home">
      <div className="hero-copy"><p className="eyebrow"><span className="status-pulse" /> FULL STACK DEVELOPER <span className="eyebrow-divider">/</span> LAHORE, PK</p>
        <h1>I build digital<br />experiences with<br /><span className="headline-accent">purpose.</span></h1>
        <p className="hero-intro">I&apos;m Ali — a developer turning ideas into thoughtful, fast and easy-to-use web products. From the first sketch to the working backend, I care about every detail.</p>
        <div className="hero-actions"><a className="button button-primary" href="#work">Explore my work <Arrow /></a><a className="text-link" href="#contact">Have a project in mind? <Arrow diagonal /></a></div>
        <div className="hero-meta"><span>Currently open to opportunities</span><span className="meta-dot">✳</span><span>Remote friendly</span></div>
      </div>
      <div className="hero-art" aria-label="A preview of Ali's developer workspace"><div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-tag tag-top">DESIGN <span>+</span> DEVELOPMENT</div>
        <div className="browser-card"><div className="browser-bar"><span /><span /><span /><div>ali-raza.dev</div><b>↗</b></div><div className="browser-content"><div className="browser-left"><small>INDEPENDENT DEVELOPER</small><strong>Good ideas<br />deserve great<br /><i>interfaces.</i></strong><span className="browser-link">View selected work <b>↗</b></span></div><div className="browser-visual"><div className="visual-shape shape-a" /><div className="visual-shape shape-b" /><div className="visual-spark">✳</div><div className="visual-caption">Thoughtfully<br />made for people.</div></div></div><div className="browser-footer"><span>01 — 04</span><span>SCROLL TO EXPLORE ↓</span></div></div>
        <div className="float-chip chip-stack"><span className="chip-icon">&lt;/&gt;</span><span>Modern stack<br /><b>React · Next.js</b></span></div><div className="float-chip chip-location"><span className="location-pin">⌖</span><span>Based in<br /><b>Lahore, Pakistan</b></span></div><div className="art-index">AR <span>—</span> 2026</div>
      </div>
    </section>

    <section className="capabilities" aria-label="Core technologies"><div className="capabilities-inner"><span className="cap-label">A FEW THINGS I WORK WITH</span><div className="skill-marquee">{skills.map((skill) => <span className="skill-pill" key={skill}><i />{skill}</span>)}</div></div></section>

    <section className="work-section section-wrap" id="work"><div className="section-heading reveal"><div><p className="eyebrow">A SELECTION OF RECENT WORK</p><h2>Made to work.<br /><span>Made to feel right.</span></h2></div><p className="section-side-copy">A mix of web experiences, commerce and product work — built around real people and practical goals.</p></div>
      <div className="project-toolbar"><p>SELECTED PROJECTS <span>({String(visibleProjects.length).padStart(2, "0")})</span></p><div className="project-filters" role="group" aria-label="Filter projects">{filters.map((filter) => <button key={filter} className={activeFilter === filter ? "filter-active" : ""} onClick={() => setActiveFilter(filter)} type="button">{filter}</button>)}</div></div>
      <div className="project-grid">{visibleProjects.map((project, index) => <article className={`project-card reveal ${index === 0 ? "project-featured" : ""}`} key={project.title}>
        <a className={`project-art ${project.art}`} href={project.href} target="_blank" rel="noreferrer" aria-label={`Open ${project.title}`}><img src={project.image} alt="" loading="lazy" /><span className="project-art-label">{project.type}</span><span className="project-open"><Arrow diagonal /></span><span className="art-overlay" /></a>
        <div className="project-details"><div><p className="project-category">{project.category} <span>—</span> 0{index + 1}</p><h3>{project.title}</h3><p className="project-description">{project.description}</p></div><div className="project-tags">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
      </article>)}{visibleProjects.length === 0 && <p className="empty-projects">More work in this category is on the way.</p>}</div>
      <a className="all-work-link" href="https://github.com/meharaliraza207333-byte" target="_blank" rel="noreferrer">More on GitHub <Arrow diagonal /></a>
    </section>

    <section className="about-section" id="about"><div className="about-inner section-wrap"><div className="about-stamp reveal"><div className="stamp-circle"><Mark /><span>CURIOUS BY NATURE · BUILT WITH CARE ·</span></div><span className="stamp-caption">A little about me</span></div>
      <div className="about-copy reveal"><p className="eyebrow">BEHIND THE KEYBOARD</p><h2>Technical thinking.<br /><span>Human perspective.</span></h2><p>I&apos;m a Lahore-based full stack developer and ADSE student at Aptech. I enjoy bringing the visual and technical sides of a product together — crafting clear interfaces, building reliable features and making the details feel considered.</p><p>My toolkit spans React and Next.js on the frontend, with PHP, Laravel and MySQL for the backend. I also build and customize WordPress experiences for growing businesses.</p><a className="text-link about-link" href="/Assets/cv/ALI_Raza_CV_Corrected.pdf" target="_blank" rel="noreferrer">View my résumé <Arrow diagonal /></a></div>
      <div className="about-facts reveal"><div><span>01</span><p>Thoughtful<br />problem solving</p></div><div><span>02</span><p>Responsive<br />by default</p></div><div><span>03</span><p>Always learning<br />and improving</p></div></div>
    </div></section>

    <section className="services-section section-wrap" id="services"><div className="section-heading reveal"><div><p className="eyebrow">HOW I CAN HELP</p><h2>From concept<br />to <span>launch.</span></h2></div><p className="section-side-copy">Whether you need a complete product or a sharper online presence, I can help bring the pieces together.</p></div>
      <div className="service-grid"><article className="service-card reveal"><span className="service-number">01 / WEB</span><div className="service-icon">✳</div><h3>Web development</h3><p>Fast, accessible websites and applications built with modern frontend and backend tools.</p><span className="service-stack">React · Next.js · Laravel</span></article><article className="service-card reveal"><span className="service-number">02 / DESIGN</span><div className="service-icon">⌘</div><h3>UI &amp; UX design</h3><p>Clear, considered interfaces that make a product easier to understand and use.</p><span className="service-stack">Responsive · User-first</span></article><article className="service-card reveal"><span className="service-number">03 / COMMERCE</span><div className="service-icon">↗</div><h3>WordPress &amp; commerce</h3><p>Flexible business websites and stores that are simple to manage and ready to grow.</p><span className="service-stack">WordPress · WooCommerce</span></article></div>
    </section>

    <section className="contact-section section-wrap" id="contact"><div className="contact-panel reveal"><div className="contact-orb" /><div className="contact-copy"><p className="eyebrow">HAVE SOMETHING GOOD IN MIND?</p><h2>Let&apos;s make it<br /><span>happen.</span></h2><p>I&apos;m open to full stack roles, collaborations and selected freelance projects. Tell me what you&apos;re working on.</p><a className="button button-light" href="mailto:meharaliraza207333@gmail.com">Start a conversation <Arrow diagonal /></a></div><div className="contact-aside"><span className="contact-aside-mark">AR<span>.</span></span><span>GOOD WORK STARTS<br />WITH A CONVERSATION.</span><a href="mailto:meharaliraza207333@gmail.com">meharaliraza207333@gmail.com</a></div></div></section>
    <footer className="site-footer"><div className="footer-inner section-wrap"><a className="brand footer-brand" href="#home"><Mark /><span>Ali Raza</span></a><p>Designed with care. Built with curiosity.</p><div><a href="https://github.com/meharaliraza207333-byte" target="_blank" rel="noreferrer">GitHub <Arrow diagonal /></a><a href="https://www.linkedin.com/in/ali-raza-0301333a9/" target="_blank" rel="noreferrer">LinkedIn <Arrow diagonal /></a></div><span className="copyright">© {year} Ali Raza</span></div></footer>
  </main>;
}
