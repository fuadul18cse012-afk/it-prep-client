import React, { useState } from "react";

const STATUS_ORDER = ["not-started", "in-progress", "completed", "needs-revision"];

const STATUS_LABEL = {
  "not-started": "Not started",
  "in-progress": "In progress",
  completed: "Completed",
  "needs-revision": "Needs revision",
};

const STATUS_ICON = {
  "not-started": "",
  "in-progress": "",
  completed: "✓",
  "needs-revision": "!",
};

export default function ClassRow({ cls, subject, progress, onUpdate }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const status = progress?.status || "not-started";
  const confidence = progress?.confidence || 0;
  const notes = progress?.notes || "";
  const plannedDate = progress?.plannedDate ? progress.plannedDate.substring(0, 10) : "";
  const completedDate = progress?.completedDate ? new Date(progress.completedDate).toLocaleString() : null;
  const isExam = subject.toLowerCase().includes("exam");

  function cycleStatus() {
    const idx = STATUS_ORDER.indexOf(status);
    const next = STATUS_ORDER[(idx + 1) % STATUS_ORDER.length];
    onUpdate(cls.id, { status: next });
  }

  function setConfidence(n) {
    onUpdate(cls.id, { confidence: n === confidence ? 0 : n });
  }

  return (
    <div className={`class-row ${isExpanded ? "is-expanded" : ""}`}>
      <button
        className={`class-row-check status-${status}`}
        onClick={cycleStatus}
        title={STATUS_LABEL[status]}
        aria-label={`Mark ${cls.no} as next status (currently ${STATUS_LABEL[status]})`}
      >
        {STATUS_ICON[status]}
      </button>

      <div className="class-row-num">
        {cls.no}
        <span>{cls.totalClass} cls</span>
      </div>

      <div className="class-row-body">
        <div className={`class-row-topic ${status === "completed" ? "is-completed" : ""}`}>
          {cls.topic}
        </div>
        <div className="class-row-tags">
          {isExam && <span className="tag exam">Exam</span>}
          {status === "needs-revision" && <span className="tag">Flagged for revision</span>}
        </div>
      </div>

      <div className="class-row-actions">
        <div className="confidence-stars" role="group" aria-label="Confidence rating">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              className={`confidence-star ${n <= confidence ? "filled" : ""}`}
              onClick={() => setConfidence(n)}
              aria-label={`Set confidence ${n} of 5`}
              title={`Confidence: ${n}/5`}
            >
              ★
            </button>
          ))}
        </div>
        <select
          className="status-select"
          value={status}
          onChange={(e) => onUpdate(cls.id, { status: e.target.value })}
          aria-label={`Status for ${cls.no}`}
        >
          {STATUS_ORDER.map((s) => (
            <option key={s} value={s}>
              {STATUS_LABEL[s]}
            </option>
          ))}
        </select>
        <button 
          className={`btn-toggle-details ${isExpanded ? "active" : ""}`}
          onClick={() => setIsExpanded(!isExpanded)}
          aria-label="Toggle details"
          title="Details"
        >
          {isExpanded ? "▲" : "▼"}
        </button>
      </div>

      {isExpanded && (
        <div className="class-row-details">
          <div className="details-group">
            <label htmlFor={`notes-${cls.id}`}>Notes</label>
            <textarea
              id={`notes-${cls.id}`}
              className="details-textarea"
              placeholder="Add your notes..."
              defaultValue={notes}
              onBlur={(e) => onUpdate(cls.id, { notes: e.target.value })}
            />
          </div>
          <div className="details-row">
            <div className="details-group">
              <label htmlFor={`plannedDate-${cls.id}`}>Planned Date</label>
              <input
                id={`plannedDate-${cls.id}`}
                type="date"
                className="details-input"
                value={plannedDate}
                onChange={(e) => onUpdate(cls.id, { plannedDate: e.target.value || null })}
              />
            </div>
            {completedDate && (
              <div className="details-group">
                <label>Completed On</label>
                <div className="details-text-read">{completedDate}</div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
