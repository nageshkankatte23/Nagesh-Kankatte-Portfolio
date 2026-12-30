import React, { lazy, Suspense, useState } from "react";
import { createRoot } from "react-dom/client";
import { Arrow, Mark, ProjectCard, SectionHeading } from "./components";
import { profile, projects, skills } from "./data";
import "./styles.css";

const ProjectDialog = lazy(() => import("./ProjectDialog"));
const links = [["About", "about"], ["Projects", "projects"], ["Skills", "skills"], ["Resume", "resume"]];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  return <header className="site-header">
    <div className="header-inner wrap">
      <a className="brand" href="#top" onClick={() => setMenuOpen(false)}><Mark /><span>{profile.name}</span></a>
      <button className="menu-button" aria-expanded={menuOpen} aria-controls="main-nav"
        onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? "Close" : "Menu"}</button>
      <nav id="main-nav" aria-label="Main navigation" className={menuOpen ? "nav open" : "nav"}>
        {links.map(([label, id]) => <a key={id} href={"#" + id} onClick={() => setMenuOpen(false)}>{label}</a>)}
        <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>Contact <Arrow diagonal /></a>
      </nav>
    </div>
  </header>;
}

function Hero() {
  return <section className="hero" aria-labelledby="hero-title">
    <div className="hero-inner wrap">
      <div className="hero-copy">
        <div className="hero-kicker"><span className="status-dot" /> Frontend developer / Portfolio</div>
        <h1 id="hero-title">Building for<br />the <em>web.</em></h1>
        <p>I’m {profile.name}, an aspiring frontend developer who enjoys creating attractive, responsive websites with HTML, CSS, JavaScript and React.</p>
        <div className="hero-actions">
          <a className="button primary" href="#projects">Explore projects <Arrow /></a>
          <a className="button ghost" href="#contact">Get in touch <Arrow diagonal /></a>
        </div>
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="art-caption"><span>Visual study</span><span>01 / 03</span></div>
        <img src={import.meta.env.BASE_URL + "hero-orbit.webp"} alt="" width="1100" height="901" fetchPriority="high" />
        <div className="art-caption bottom"><span>Form &amp; motion</span><span>Study — 026</span></div>
      </div>
    </div>
  </section>;
}

function App() {
  const [selected, setSelected] = useState(null);
  const [copyState, setCopyState] = useState("");
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyState("Email copied");
    } catch {
      setCopyState("Copy unavailable. Use the email link.");
    }
  }
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <div id="top"><Header /></div>
    <main id="main">
      <Hero />
      <section id="about" className="section wrap about-section">
        <SectionHeading number="01" eyebrow="About me" title="A little about me." />
        <div className="about-copy">
          <p>I’m Nagesh Kankatte, an aspiring web developer with skills in HTML, CSS, JavaScript and React. I enjoy designing attractive, user-friendly websites and learning new technologies. My goal is to become a professional frontend developer and build creative web applications.</p>
          <div className="about-facts"><span>Focus <strong>Frontend development</strong></span><span>Goal <strong>Professional developer</strong></span></div>
        </div>
      </section>
      <section id="projects" className="work-section">
        <div className="section wrap">
          <SectionHeading number="02" eyebrow="Selected work" title="Projects" description="Sample project concepts to replace with your own work." />
          <div className="project-grid">{projects.map(project =>
            <ProjectCard key={project.id} project={project} onOpen={setSelected} />)}</div>
        </div>
      </section>
      <section id="skills" className="section wrap">
        <SectionHeading number="03" eyebrow="Capabilities" title="Skills" />
        <div className="skills-grid">{skills.map(group => <article className="skill-group" key={group.label}>
          <h3>{group.label}</h3><div className="skill-list">{group.items.map(item => <span key={item}>{item}</span>)}</div>
        </article>)}</div>
      </section>
      <section id="resume" className="resume-section">
        <div className="section wrap resume-inner">
          <SectionHeading number="04" eyebrow="Profile" title="Resume" description="A sample overview of my frontend skills and interests." />
          <a className="button dark-button" href={import.meta.env.BASE_URL + "resume.pdf"} download>Download resume <Arrow diagonal /></a>
        </div>
      </section>
      <section id="contact" className="contact-section">
        <div className="section wrap contact-inner">
          <SectionHeading number="05" eyebrow="Contact" title="Let’s build something." description="Have a project or an opportunity in mind? I’d love to hear about it." />
          <div className="contact-actions">
            <a className="button primary" href={"mailto:" + profile.email}>Email me <Arrow diagonal /></a>
            <button className="button ghost" onClick={copyEmail}>Copy email</button>
            <span role="status" className="copy-status">{copyState}</span>
          </div>
        </div>
      </section>
    </main>
    <footer className="footer wrap"><span>© {new Date().getFullYear()} {profile.name}</span><a href="#top">Back to top ↑</a></footer>
    {selected && <Suspense fallback={<div className="loading-dialog" role="status">Loading case study…</div>}>
      <ProjectDialog project={selected} onClose={() => setSelected(null)} />
    </Suspense>}
  </>;
}

createRoot(document.getElementById("root")).render(<App />);
