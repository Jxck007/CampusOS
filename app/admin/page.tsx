"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Filter, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { MOCK_APPLICATIONS } from "@/lib/mockData";
import type { Application } from "@/lib/types";

const STATUS_OPTIONS = ["All", "Under Review", "Documents Pending", "Accepted", "Rejected"];
const PROGRAM_OPTIONS = ["All", "MS Computer Science", "MS Data Science", "MS AI"];

export default function AdminPage() {
  const [statusFilter, setStatusFilter] = useState("All");
  const [programFilter, setProgramFilter] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = MOCK_APPLICATIONS.filter((app) => {
    const matchStatus = statusFilter === "All" || app.status === statusFilter;
    const matchProgram = programFilter === "All" || app.program === programFilter;
    const matchSearch =
      !search ||
      app.name.toLowerCase().includes(search.toLowerCase()) ||
      app.program.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchProgram && matchSearch;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-2 text-2xl font-bold text-slate-900 sm:text-3xl">
        Admin / Admissions Dashboard
      </h1>
      <p className="mb-8 text-slate-600">
        Application list, AI scoring indicators, filters, and workflow.
      </p>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        <Card hover={false}>
          <div className="flex flex-wrap items-center gap-4">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search by name or program..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-lg border border-slate-200 py-2 pl-10 pr-4 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-slate-500" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              >
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <select
                value={programFilter}
                onChange={(e) => setProgramFilter(e.target.value)}
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              >
                {PROGRAM_OPTIONS.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </Card>

        <Card hover={false}>
          <h2 className="text-lg font-semibold text-slate-900 mb-4">
            Application list
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-left text-slate-500">
                  <th className="pb-3 font-medium">Name</th>
                  <th className="pb-3 font-medium">Program</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 font-medium">AI Score</th>
                  <th className="pb-3 font-medium">Submitted</th>
                  <th className="pb-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((app, i) => (
                  <motion.tr
                    key={app.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.03 }}
                    className="border-b border-slate-100 hover:bg-slate-50/50"
                  >
                    <td className="py-4 font-medium text-slate-900">{app.name}</td>
                    <td className="py-4 text-slate-600">{app.program}</td>
                    <td className="py-4">
                      <StatusBadge status={app.status} />
                    </td>
                    <td className="py-4">
                      {app.aiScore != null ? (
                        <span className="inline-flex items-center gap-1 rounded bg-primary-100 px-2 py-0.5 text-xs font-medium text-primary-700">
                          <Sparkles className="h-3.5 w-3" /> {app.aiScore}
                        </span>
                      ) : (
                        "—"
                      )}
                    </td>
                    <td className="py-4 text-slate-500">{app.submittedAt}</td>
                    <td className="py-4">
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm">
                          View
                        </Button>
                        <Button variant="outline" size="sm">
                          Update status
                        </Button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && (
            <p className="py-8 text-center text-slate-500">No applications match filters.</p>
          )}
        </Card>
      </motion.div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    "Under Review": "bg-amber-100 text-amber-800",
    "Documents Pending": "bg-slate-100 text-slate-700",
    Accepted: "bg-accent-100 text-accent-700",
    Rejected: "bg-red-100 text-red-700",
  };
  const style = styles[status] ?? "bg-slate-100 text-slate-700";
  return (
    <span className={`inline-block rounded px-2 py-0.5 text-xs font-medium ${style}`}>
      {status}
    </span>
  );
}
