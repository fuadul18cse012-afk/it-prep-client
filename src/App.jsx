import React, { useEffect, useMemo, useState, useCallback } from "react";
import { curriculum, totalClassCount } from "./data/curriculum.js";
import { fetchProgress, updateProgress, resetProgress } from "./api.js";
import Masthead from "./components/Masthead.jsx";
import Sidebar from "./components/Sidebar.jsx";
import ClassRow from "./components/ClassRow.jsx";
import WeekStrip from "./components/WeekStrip.jsx";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "not-started", label: "Not started" },
  { key: "in-progress", label: "In progress" },
  { key: "completed", label: "Completed" },
  { key: "needs-revision", label: "Needs revision" },
];

export default function App() {
  const [progressList, setProgressList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeSubject, setActiveSubject] = useState(null);
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    let cancelled = false;
    fetchProgress()
      .then((data) => {
        if (!cancelled) setProgressList(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || "Could not load progress from the server.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const progressMap = useMemo(() => {
    const map = {};
    for (const p of progressList) map[p.classId] = p;
    return map;
  }, [progressList]);

  const completedCount = useMemo(
    () => progressList.filter((p) => p.status === "completed").length,
    [progressList]
  );

  const handleUpdate = useCallback(async (classId, payload) => {
    // optimistic update
    setProgressList((prev) => {
      const exists = prev.some((p) => p.classId === classId);
      if (exists) {
        return prev.map((p) => (p.classId === classId ? { ...p, ...payload } : p));
      }
      return [...prev, { classId, status: "not-started", confidence: 0, ...payload }];
    });
    try {
      const updated = await updateProgress(classId, payload);
      setProgressList((prev) => prev.map((p) => (p.classId === classId ? updated : p)));
    } catch (err) {
      setError(err.message || "Could not save that change. It may not persist.");
    }
  }, []);

  const handleReset = useCallback(async () => {
    if (!window.confirm("Reset all progress for every class? This cannot be undone.")) return;
    try {
      const fresh = await resetProgress();
      setProgressList(fresh);
    } catch (err) {
      setError(err.message || "Could not reset progress.");
    }
  }, []);

  const visibleCurriculum = useMemo(() => {
    const q = search.trim().toLowerCase();
    return curriculum
      .filter((s) => activeSubject === null || s.subject === activeSubject)
      .map((s) => ({
        ...s,
        classes: s.classes.filter((c) => {
          const status = progressMap[c.id]?.status || "not-started";
          if (statusFilter !== "all" && status !== statusFilter) return false;
          if (q && !c.topic.toLowerCase().includes(q) && !c.no.toLowerCase().includes(q) && !s.subject.toLowerCase().includes(q)) {
            return false;
          }
          return true;
        }),
      }))
      .filter((s) => s.classes.length > 0);
  }, [activeSubject, statusFilter, search, progressMap]);

  return (
    <div className="app-shell">
      <Masthead completed={completedCount} total={totalClassCount} />

      <Sidebar
        curriculum={curriculum}
        progressMap={progressMap}
        activeSubject={activeSubject}
        onSelectSubject={setActiveSubject}
      />

      <main className="main">
        {error && <div className="banner banner-error">{error}</div>}
        {loading && <div className="banner banner-info">Loading your course ledger…</div>}

        {!loading && (
          <>
            <div className="toolbar">
              <div className="toolbar-left">
                <h2>{activeSubject || "Full 12-Week Plan"}</h2>
                <p>
                  {activeSubject
                    ? "Mark each class as you study it — your progress saves automatically."
                    : "Suggested weekly pacing across all 54 classes."}
                </p>
              </div>
              <div className="toolbar-actions">
                <input
                  className="search-input"
                  type="search"
                  placeholder="Search topics…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  aria-label="Search topics"
                />
                <button className="btn btn-danger" onClick={handleReset}>
                  Reset all
                </button>
              </div>
            </div>

            {!activeSubject && !search && <WeekStrip progressMap={progressMap} />}

            <div className="filter-pills" style={{ marginBottom: 20 }}>
              {FILTERS.map((f) => (
                <button
                  key={f.key}
                  className={`pill ${statusFilter === f.key ? "active" : ""}`}
                  onClick={() => setStatusFilter(f.key)}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {visibleCurriculum.length === 0 && (
              <div className="empty-state">
                <div className="empty-state-title">No classes match this view</div>
                <p>Try clearing the search or switching the filter back to "All".</p>
              </div>
            )}

            {visibleCurriculum.map((s) => {
              const total = s.classes.length;
              const done = s.classes.filter((c) => progressMap[c.id]?.status === "completed").length;
              return (
                <section className="subject-block" key={s.subject}>
                  <div className="subject-block-header">
                    <span className="subject-block-name">{s.subject}</span>
                    <span className="subject-block-meta">
                      {done}/{total} complete
                    </span>
                  </div>
                  {s.classes.map((cls) => (
                    <ClassRow
                      key={cls.id}
                      cls={cls}
                      subject={s.subject}
                      progress={progressMap[cls.id]}
                      onUpdate={handleUpdate}
                    />
                  ))}
                </section>
              );
            })}

            <div className="footnote">
              <span>COMPACT Online IT Job Coaching — Batch #12 — All IT Job Preparation</span>
              <span>Progress is saved to your tracker database as you go.</span>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
