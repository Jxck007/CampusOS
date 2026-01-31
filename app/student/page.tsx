"use client";

import { motion } from "framer-motion";
import { FileText, Sparkles, Briefcase, ChevronRight } from "lucide-react";
import { PageContainer } from "@/components/ui/PageContainer";
import { Sidebar } from "@/components/ui/Sidebar";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

export default function StudentDashboardPage() {
  return (
    <PageContainer withSidebar>
      <Sidebar />
      <div className="flex-1 overflow-auto p-6 lg:p-8">
        <h1 className="mb-6 text-2xl font-bold text-slate-900">Dashboard</h1>

        <div className="grid gap-6 sm:grid-cols-2 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
          >
            <Link href="/resume-analysis">
              <Card hover>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="rounded-xl bg-primary-100 p-3">
                      <FileText className="h-8 w-8 text-primary-600" />
                    </div>
                    <div>
                      <h2 className="text-lg font-semibold text-slate-900">
                        Resume Analysis
                      </h2>
                      <p className="text-sm text-slate-600 mt-1">
                        Upload your resume. Get AI-powered skill recommendations to land your dream job.
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="h-5 w-5 text-slate-400 shrink-0" />
                </div>
              </Card>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Link href="/portfolio">
              <Card hover>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="rounded-xl bg-accent-100 p-3">
                      <Briefcase className="h-8 w-8 text-accent-600" />
                    </div>
                    <div>
                      <h2 className="text-lg font-semibold text-slate-900">
                        Portfolio Builder
                      </h2>
                      <p className="text-sm text-slate-600 mt-1">
                        Build a professional portfolio. Edit skills, projects, and generate a polished resume-style layout.
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="h-5 w-5 text-slate-400 shrink-0" />
                </div>
              </Card>
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <Card hover={false}>
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="h-5 w-5 text-accent-600" />
              <h2 className="text-lg font-semibold text-slate-900">
                Quick start
              </h2>
            </div>
            <ol className="space-y-3 text-sm text-slate-600">
              <li className="flex items-start gap-2">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-100 text-xs font-medium text-primary-700">
                  1
                </span>
                Upload your resume in Resume Analysis to get personalized skill recommendations.
              </li>
              <li className="flex items-start gap-2">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-100 text-xs font-medium text-primary-700">
                  2
                </span>
                Add and edit your skills, projects, and experience in Portfolio Builder.
              </li>
              <li className="flex items-start gap-2">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-100 text-xs font-medium text-primary-700">
                  3
                </span>
                Generate your portfolio and use it to apply for jobs.
              </li>
            </ol>
          </Card>
        </motion.div>
      </div>
    </PageContainer>
  );
}
