import React from "react";

export const weekPlan = [
  { week: 1, name: "Computer Fundamentals + C Programming", classIds: ["c01", "c02", "c03", "c04", "c05"] },
  { week: 2, name: "Data Structure & Algorithm", classIds: ["c06", "c07", "c08", "c09"] },
  { week: 3, name: "OOP (Java)", classIds: ["c10", "c11", "c12"] },
  { week: 4, name: "Database Management System", classIds: ["c13", "c14", "c15", "c16"] },
  { week: 5, name: "Digital Electronics", classIds: ["c17", "c18", "c19", "c20"] },
  { week: 6, name: "Data Communications", classIds: ["c21", "c22", "c23", "c24"] },
  { week: 7, name: "Computer Networking", classIds: ["c25", "c26", "c27", "c28"] },
  { week: 8, name: "Operating System + Software Engineering", classIds: ["c29", "c30", "c31", "c32", "c33"] },
  { week: 9, name: "Architecture, Discrete Math, Compiler Design", classIds: ["c34", "c35", "c36", "c39"] },
  { week: 10, name: "AI, IoT/Cloud, Data Center, Circuits, Banking ICT", classIds: ["c37", "c38", "c40", "c41", "c42", "c43", "c44", "c45"] },
  { week: 11, name: "Previous Years + Exam 01-02", classIds: ["c46", "c47", "c48", "c49"] },
  { week: 12, name: "Exam 03-07 (full mock cycle)", classIds: ["c50", "c51", "c52", "c53", "c54"] },
];

export default function WeekStrip({ progressMap }) {
  return (
    <div className="week-strip">
      {weekPlan.map((w) => {
        const total = w.classIds.length;
        const done = w.classIds.filter((id) => progressMap[id]?.status === "completed").length;
        const fillPct = total === 0 ? 0 : Math.round((done / total) * 100);
        return (
          <div className="week-card" key={w.week}>
            <div className="week-card-num">Week {w.week}</div>
            <div className="week-card-name">{w.name}</div>
            <div className="week-card-bar">
              <div className="week-card-bar-fill" style={{ width: `${fillPct}%` }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
