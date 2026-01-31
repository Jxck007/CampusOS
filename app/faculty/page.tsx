"use client";

import { motion } from "framer-motion";
import { Users, TrendingUp, AlertTriangle, UserPlus } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { MOCK_FACULTY_ANALYTICS, MOCK_PROJECTS } from "@/lib/mockData";

const ENGAGEMENT_DATA = [
  { name: "Mon", engagement: 72 },
  { name: "Tue", engagement: 85 },
  { name: "Wed", engagement: 78 },
  { name: "Thu", engagement: 90 },
  { name: "Fri", engagement: 82 },
];

const PIE_DATA = [
  { name: "Active", value: 78, color: "#14b8a6" },
  { name: "At risk", value: 12, color: "#f59e0b" },
  { name: "Inactive", value: 10, color: "#94a3b8" },
];

export default function FacultyPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-6 text-2xl font-bold text-slate-900 sm:text-3xl">
        Faculty Dashboard
      </h1>
      <p className="mb-8 text-slate-600">
        Discover student talent, engagement analytics, attendance insights, and project recruitment.
      </p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        {[
          {
            label: "Total students",
            value: MOCK_FACULTY_ANALYTICS.totalStudents.toLocaleString(),
            icon: Users,
            color: "bg-primary-100 text-primary-700",
          },
          {
            label: "Engagement rate",
            value: `${MOCK_FACULTY_ANALYTICS.engagementRate}%`,
            icon: TrendingUp,
            color: "bg-accent-100 text-accent-700",
          },
          {
            label: "At-risk students",
            value: MOCK_FACULTY_ANALYTICS.atRiskCount,
            icon: AlertTriangle,
            color: "bg-amber-100 text-amber-700",
          },
          {
            label: "Project applicants",
            value: MOCK_FACULTY_ANALYTICS.projectApplicants,
            icon: UserPlus,
            color: "bg-accent-100 text-accent-700",
          },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                    <p className="mt-1 text-2xl font-bold text-slate-900">{stat.value}</p>
                  </div>
                  <div className={`rounded-lg p-2 ${stat.color}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-2 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card hover={false}>
            <h2 className="text-lg font-semibold text-slate-900 mb-4">
              Engagement analytics (mock)
            </h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ENGAGEMENT_DATA}>
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} domain={[0, 100]} />
                  <Tooltip />
                  <Bar dataKey="engagement" fill="#3372cc" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <Card hover={false}>
            <h2 className="text-lg font-semibold text-slate-900 mb-4">
              Attendance insights (mock)
            </h2>
            <div className="h-64 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={PIE_DATA}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                    label={({ name, value }) => `${name} ${value}%`}
                  >
                    {PIE_DATA.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card hover={false}>
          <h2 className="text-lg font-semibold text-slate-900 mb-4">
            Project recruitment panel
          </h2>
          <p className="text-sm text-slate-500 mb-4">
            Discover student talent and recruit for your projects.
          </p>
          <div className="space-y-3">
            {MOCK_PROJECTS.map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50/50 px-4 py-3"
              >
                <div>
                  <h3 className="font-medium text-slate-900">{p.title}</h3>
                  <p className="text-sm text-slate-500">
                    {p.ledBy === "faculty" ? "Faculty led" : "Student led"} · {p.timeCommitment}
                  </p>
                </div>
                <Button variant="outline" size="sm">
                  View applicants
                </Button>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
