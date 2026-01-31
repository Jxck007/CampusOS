"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, Users, Thermometer } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { MOCK_ATTENDANCE } from "@/lib/mockData";
import type { AttendanceSubject } from "@/lib/types";

const MOCK_AT_RISK = [
  { name: "Alex Chen", subject: "Algorithms", percent: 52 },
  { name: "Sam Wilson", subject: "Data Structures", percent: 58 },
  { name: "Jordan Kim", subject: "Machine Learning", percent: 61 },
];

const MOCK_HEATMAP: (string | number)[][] = [
  ["Mon", "Tue", "Wed", "Thu", "Fri"],
  [92, 88, 95, 90, 85],
  [78, 82, 75, 80, 88],
  [95, 90, 92, 88, 94],
];

export default function AttendancePage() {
  const [view, setView] = useState<"student" | "faculty">("student");

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
          Attendance & Class Tracker
        </h1>
        <div className="flex rounded-lg border border-slate-200 p-1 bg-slate-50">
          <button
            onClick={() => setView("student")}
            className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${
              view === "student"
                ? "bg-white text-primary-700 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Student view
          </button>
          <button
            onClick={() => setView("faculty")}
            className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${
              view === "faculty"
                ? "bg-white text-primary-700 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Faculty view
          </button>
        </div>
      </div>

      {view === "student" ? (
        <StudentView />
      ) : (
        <FacultyView />
      )}
    </div>
  );
}

function StudentView() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="grid gap-8 lg:grid-cols-2"
    >
      <div>
        <h2 className="text-lg font-semibold text-slate-900 mb-4">
          Subject-wise attendance
        </h2>
        <div className="space-y-4">
          {MOCK_ATTENDANCE.map((s, i) => (
            <AttendanceCard key={s.subject} subject={s} index={i} />
          ))}
        </div>
      </div>
      <Card hover={false}>
        <h2 className="text-lg font-semibold text-slate-900 mb-4">
          Overall summary
        </h2>
        <div className="flex flex-wrap gap-6">
          {MOCK_ATTENDANCE.map((s) => (
            <div key={s.subject} className="text-center">
              <CircularProgress value={s.percent} warning={s.warning} size={80} />
              <p className="mt-2 text-sm font-medium text-slate-700">{s.subject}</p>
            </div>
          ))}
        </div>
      </Card>
    </motion.div>
  );
}

function AttendanceCard({
  subject,
  index,
}: {
  subject: AttendanceSubject;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Card>
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-slate-900">{subject.subject}</h3>
              {subject.warning && (
                <span className="inline-flex items-center gap-1 rounded bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800">
                  <AlertTriangle className="h-3.5 w-3" /> Low attendance
                </span>
              )}
            </div>
            <p className="mt-1 text-sm text-slate-500">
              {subject.attended} of {subject.total} classes
            </p>
          </div>
          <CircularProgress value={subject.percent} warning={subject.warning} size={56} />
        </div>
      </Card>
    </motion.div>
  );
}

function CircularProgress({
  value,
  warning,
  size = 56,
}: {
  value: number;
  warning?: boolean;
  size?: number;
}) {
  const stroke = Math.max(4, size / 8);
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (value / 100) * circ;
  const color = warning ? "#f59e0b" : value >= 75 ? "#14b8a6" : "#3372cc";

  return (
    <div className="relative inline-flex" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth={stroke}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circ}
          initial={{ strokeDashoffset: circ }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.8 }}
        />
      </svg>
      <span
        className={`absolute inset-0 flex items-center justify-center font-semibold ${size <= 56 ? "text-xs" : "text-sm"}`}
        style={{ color }}
      >
        {value}%
      </span>
    </div>
  );
}

function FacultyView() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="grid gap-8 lg:grid-cols-2"
    >
      <Card hover={false}>
        <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2 mb-4">
          <Thermometer className="h-5 w-5 text-accent-600" />
          Attendance heatmap (mock)
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr>
                <th className="text-left py-2 text-slate-500">Day</th>
                {MOCK_HEATMAP[0].map((d) => (
                  <th key={d} className="py-2 text-slate-500">
                    {d}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MOCK_HEATMAP.slice(1).map((row, i) => (
                <tr key={i}>
                  <td className="py-2 text-slate-600">Week {i + 1}</td>
                    {row.map((v, j) => {
                      const num = Number(v);
                      const isNum = !Number.isNaN(num);
                      return (
                        <td key={j} className="py-2">
                          <span
                            className="inline-block rounded px-2 py-1 text-xs font-medium"
                            style={{
                              backgroundColor: isNum
                                ? num >= 90
                                  ? "rgba(20, 184, 166, 0.2)"
                                  : num >= 75
                                  ? "rgba(51, 114, 204, 0.2)"
                                  : "rgba(245, 158, 11, 0.2)"
                                : "transparent",
                              color: isNum
                                ? num >= 90
                                  ? "#0f766e"
                                  : num >= 75
                                  ? "#1e3c78"
                                  : "#b45309"
                                : "#64748b",
                            }}
                          >
                            {v}%
                          </span>
                        </td>
                      );
                    })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      <Card hover={false}>
        <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2 mb-4">
          <Users className="h-5 w-5 text-amber-600" />
          At-risk students (mock)
        </h2>
        <ul className="space-y-3">
          {MOCK_AT_RISK.map((s) => (
            <li
              key={s.name}
              className="flex items-center justify-between rounded-lg border border-slate-200 bg-amber-50/50 px-4 py-3"
            >
              <div>
                <p className="font-medium text-slate-900">{s.name}</p>
                <p className="text-sm text-slate-500">{s.subject}</p>
              </div>
              <span className="rounded bg-amber-200 px-2 py-1 text-sm font-medium text-amber-800">
                {s.percent}%
              </span>
            </li>
          ))}
        </ul>
      </Card>
    </motion.div>
  );
}
