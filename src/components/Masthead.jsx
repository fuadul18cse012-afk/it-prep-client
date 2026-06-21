import React from "react";

export default function Masthead({ completed, total }) {
  const pct = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <header className="masthead">
      <div className="masthead-main">
        <div className="masthead-id">
          <span className="masthead-batch">Batch #12</span>
          <span className="masthead-sub">All IT Job Preparation</span>
        </div>
        <h1 className="masthead-title">COMPACT Course Ledger</h1>
        <p className="masthead-sub">Online IT Job Coaching — 54-class outline, tracked class by class</p>
      </div>

      <div className="masthead-stamp">
        <div className="masthead-counts">
          <strong>
            {completed} / {total}
          </strong>
          classes completed
        </div>
        <div className="seal" aria-label={`${pct} percent complete`}>
          <span className="seal-pct">{pct}%</span>
          <span className="seal-label">Cleared</span>
        </div>
      </div>
    </header>
  );
}
