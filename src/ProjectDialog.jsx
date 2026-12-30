import React, { useEffect, useRef } from "react";

export default function ProjectDialog({ project, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => { if (dialog.open) dialog.close(); };
  }, []);
  return <dialog ref={ref} className="case-dialog" onClose={onClose}
    onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
    <div className="dialog-body">
      <button className="close-button" onClick={() => ref.current.close()} aria-label="Close case study">×</button>
      <div className="section-kicker">Case study / {project.year}</div>
      <h2>{project.name}</h2>
      <p className="dialog-lead">{project.summary}</p>
      <img src={import.meta.env.BASE_URL + project.image} alt={project.alt} width="720" height="450" />
      {[["Challenge", project.challenge], ["Approach", project.approach], ["Outcome", project.outcome]].map(([title, text]) =>
        <section key={title}><h3>{title}</h3><p>{text}</p></section>)}
      <div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
    </div>
  </dialog>;
}
