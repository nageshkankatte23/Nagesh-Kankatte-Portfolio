import React from "react";

export function Arrow({ diagonal = false }) {
  return diagonal
    ? <svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M6 18 18 6M8 6h10v10" /></svg>
    : <svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M4 12h15m-6-6 6 6-6 6" /></svg>;
}

export function Mark() {
  return <svg className="mark" aria-hidden="true" viewBox="0 0 40 40">
    <rect width="40" height="40" rx="12" fill="currentColor" />
    <path d="M9 28 17 11h4l-8 17H9Zm10 0 8-17h4l-8 17h-4Z" fill="#c9f264" />
  </svg>;
}

export function SectionHeading({ number, eyebrow, title, description }) {
  return <div className="section-heading">
    <div className="section-kicker"><span>{number}</span> / {eyebrow}</div>
    <h2>{title}</h2>
    {description && <p>{description}</p>}
  </div>;
}

export function ProjectCard({ project, onOpen }) {
  return <article className="project-card">
    <button className="project-art" onClick={() => onOpen(project)}
      aria-label={"View " + project.name + " case study"}>
      <img src={import.meta.env.BASE_URL + project.image} alt={project.alt}
        loading="lazy" decoding="async" width="720" height="450" />
      <span className="art-arrow"><Arrow diagonal /></span>
    </button>
    <div className="project-meta"><span>{project.category}</span><span>{project.year}</span></div>
    <h3><button className="text-button" onClick={() => onOpen(project)}>{project.name}</button></h3>
    <p>{project.summary}</p>
    <div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
  </article>;
}

