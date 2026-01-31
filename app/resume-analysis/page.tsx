"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import {
  Upload,
  FileText,
  Sparkles,
  TrendingUp,
  Target,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

const MOCK_CURRENT_SKILLS = ["Python", "React", "SQL", "Git"];
const MOCK_RECOMMENDED_SKILLS = [
  { skill: "TypeScript", reason: "High demand in frontend roles", priority: "High" },
  { skill: "System Design", reason: "Required for senior positions", priority: "High" },
  { skill: "Docker/Kubernetes", reason: "DevOps skills increase hireability", priority: "Medium" },
  { skill: "GraphQL", reason: "Modern API development", priority: "Medium" },
  { skill: "AWS/Cloud", reason: "Most jobs require cloud experience", priority: "High" },
];
const MOCK_TIPS = [
  "Add 2–3 projects with live demos to stand out.",
  "Quantify achievements (e.g., 'Reduced load time by 40%').",
  "Tailor skills to each job description.",
  "Include certifications (AWS, Google Cloud) if relevant.",
];

export default function ResumeAnalysisPage() {
  const [file, setFile] = useState<File | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) {
      setFile(f);
      setAnalyzed(false);
    }
    e.target.value = "";
  };

  const handleAnalyze = () => {
    if (!file) return;
    setAnalyzing(true);
    setTimeout(() => {
      setAnalyzing(false);
      setAnalyzed(true);
    }, 2000);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-2 text-2xl font-bold text-slate-900 sm:text-3xl">
        Resume Analysis
      </h1>
      <p className="mb-8 text-slate-600">
        Upload your resume. AI will analyze it and recommend skills to learn for better job placement.
      </p>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-8"
      >
        <Card hover={false}>
          <div className="flex flex-col sm:flex-row items-start gap-6">
            <div
              onClick={() => fileInputRef.current?.click()}
              className="flex-1 w-full rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/50 p-8 text-center cursor-pointer hover:border-primary-400 hover:bg-primary-50/30 transition-colors"
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.doc,.docx"
                className="hidden"
                onChange={handleFileChange}
              />
              <Upload className="h-12 w-12 mx-auto text-slate-400 mb-3" />
              <p className="font-medium text-slate-700">
                {file ? file.name : "Click to upload your resume"}
              </p>
              <p className="text-sm text-slate-500 mt-1">
                PDF, DOC, or DOCX (max 5MB)
              </p>
            </div>
            <Button
              variant="accent"
              size="lg"
              onClick={handleAnalyze}
              className="shrink-0"
            >
              {analyzing ? (
                <span className="flex items-center gap-2">
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  Analyzing…
                </span>
              ) : (
                "Analyze resume"
              )}
            </Button>
          </div>
        </Card>

        {analyzed && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <Card hover={false}>
              <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2 mb-4">
                <FileText className="h-5 w-5 text-primary-600" />
                Current skills (from resume)
              </h2>
              <div className="flex flex-wrap gap-2">
                {MOCK_CURRENT_SKILLS.map((s) => (
                  <span
                    key={s}
                    className="rounded-lg bg-primary-100 px-3 py-1.5 text-sm font-medium text-primary-700"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </Card>

            <Card hover={false}>
              <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2 mb-4">
                <Sparkles className="h-5 w-5 text-accent-600" />
                Skills to learn — recommended for job placement
              </h2>
              <p className="text-sm text-slate-600 mb-4">
                Based on your resume, these skills will improve your chances of getting selected.
              </p>
              <ul className="space-y-3">
                {MOCK_RECOMMENDED_SKILLS.map((r, i) => (
                  <li
                    key={r.skill}
                    className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-4"
                  >
                    <Target className="h-5 w-5 text-accent-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-slate-900">{r.skill}</span>
                        <span
                          className={`rounded px-2 py-0.5 text-xs font-medium ${
                            r.priority === "High"
                              ? "bg-amber-100 text-amber-800"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {r.priority} priority
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 mt-1">{r.reason}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Card>

            <Card hover={false}>
              <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2 mb-4">
                <TrendingUp className="h-5 w-5 text-accent-600" />
                Tips to improve and get selected
              </h2>
              <ul className="space-y-2">
                {MOCK_TIPS.map((t) => (
                  <li key={t} className="flex items-start gap-2 text-sm text-slate-700">
                    <CheckCircle2 className="h-4 w-4 text-accent-600 shrink-0 mt-0.5" />
                    {t}
                  </li>
                ))}
              </ul>
            </Card>

            <div className="flex flex-wrap gap-4">
              <Link href="/portfolio">
                <Button variant="primary" size="lg">
                  Build portfolio
                </Button>
              </Link>
              <Button variant="outline" size="lg" onClick={() => setAnalyzed(false)}>
                Upload different resume
              </Button>
            </div>
          </motion.div>
        )}

        {!analyzed && !analyzing && file && (
          <p className="text-sm text-slate-500 flex items-center gap-2">
            <AlertCircle className="h-4 w-4" />
            Click &quot;Analyze resume&quot; to see recommendations.
          </p>
        )}
      </motion.div>
    </div>
  );
}
