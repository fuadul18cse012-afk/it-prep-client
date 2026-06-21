import React from "react";

export default function Sidebar({ curriculum, progressMap, activeSubject, onSelectSubject }) {
  return (
    <nav className="sidebar" aria-label="Subject index">
      <div className="sidebar-heading">Course Index</div>

      <button
        className={`sidebar-item ${activeSubject === null ? "active" : ""}`}
        onClick={() => onSelectSubject(null)}
      >
        <span className="sidebar-dot" style={{ background: "var(--amber)" }} />
        <span className="sidebar-item-name">All Subjects</span>
      </button>

      {curriculum.map((s) => {
        const total = s.classes.length;
        const done = s.classes.filter((c) => progressMap[c.id]?.status === "completed").length;
        const inProgress = s.classes.some((c) => progressMap[c.id]?.status === "in-progress");
        let dotClass = "";
        if (done === total) dotClass = "complete";
        else if (done > 0 || inProgress) dotClass = "partial";

        return (
          <button
            key={s.subject}
            className={`sidebar-item ${activeSubject === s.subject ? "active" : ""}`}
            onClick={() => onSelectSubject(s.subject)}
          >
            <span className={`sidebar-dot ${dotClass}`} />
            <span className="sidebar-item-name">{s.subject}</span>
            <span className="sidebar-item-frac">
              {done}/{total}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
