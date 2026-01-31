"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Upload, Tag, Clock, Users, CheckCircle2, Zap } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { PageContainer } from "@/components/ui/PageContainer";
import { MOCK_PROJECTS } from "@/lib/mockData";
import type { Project } from "@/lib/types";

const SKILL_TAGS = [
  "Python",
  "React",
  "TypeScript",
  "Machine Learning",
  "Data Science",
  "NLP",
  "React Native",
  "API",
];

export default function ProjectsPage() {
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [matched, setMatched] = useState(false);
  const [searched, setSearched] = useState(false);
  const [joinedIds, setJoinedIds] = useState<Set<string>>(new Set());
  const fileInputRef = useRef<HTMLInputElement>(null);

  const toggleSkill = (s: string) => {
    setSelectedSkills((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
    );
  };

  const runSearch = () => {
    setSearched(true);
    setMatched(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setUploadedFile(file);
    e.target.value = "";
  };

  const handleJoin = (projectId: string) => {
    setJoinedIds((prev) => new Set([...Array.from(prev), projectId]));
  };

  const filteredProjects =
    searched && selectedSkills.length > 0
      ? MOCK_PROJECTS.filter((p) =>
          p.skills.some((s) => selectedSkills.includes(s))
        )
      : MOCK_PROJECTS;

  return (
    <PageContainer title="AI Project Recommender">
      <div className="space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl border border-accent-200 bg-accent-50/80 p-4 flex flex-wrap items-center justify-between gap-4"
        >
          <div className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-accent-600" />
            <span className="font-medium text-accent-800">
              {matched ? "Matched in under 2 minutes" : "Get matched in under 2 minutes"}
            </span>
          </div>
          {matched && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="inline-flex items-center gap-1 text-sm text-accent-700"
            >
              <CheckCircle2 className="h-4 w-4" /> Done
            </motion.span>
          )}
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-1 space-y-4">
            <Card hover={false}>
              <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                <Tag className="h-4 w-4" /> Select skills
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {SKILL_TAGS.map((s) => (
                  <button
                    key={s}
                    onClick={() => toggleSkill(s)}
                    className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                      selectedSkills.includes(s)
                        ? "bg-primary-600 text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </Card>
            <Card hover={false}>
              <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                <Upload className="h-4 w-4" /> Resume
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Upload your resume for better matching.
              </p>
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.doc,.docx"
                className="hidden"
                onChange={handleFileChange}
              />
              <Button
                variant="outline"
                size="sm"
                className="mt-3"
                onClick={() => fileInputRef.current?.click()}
              >
                {uploadedFile ? uploadedFile.name : "Choose file"}
              </Button>
            </Card>
            <Button
              variant="accent"
              size="lg"
              className="w-full"
              onClick={runSearch}
            >
              Find matching projects
            </Button>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">
              Matching results
            </h3>
            <div className="space-y-4">
              {filteredProjects.map((p, i) => (
                <ProjectCard
                  key={p.id}
                  project={p}
                  index={i}
                  joined={joinedIds.has(p.id)}
                  onJoin={() => handleJoin(p.id)}
                />
              ))}
              {filteredProjects.length === 0 && searched && (
                <p className="text-slate-500 py-8 text-center">
                  No projects match your selected skills. Try different skills.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </PageContainer>
  );
}

function ProjectCard({
  project,
  index,
  joined,
  onJoin,
}: {
  project: Project;
  index: number;
  joined: boolean;
  onJoin: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.08 }}
    >
      <Card>
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div>
            <h4 className="font-semibold text-slate-900">{project.title}</h4>
            <p className="mt-1 text-sm text-slate-600">{project.description}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.skills.map((s) => (
                <span
                  key={s}
                  className="rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-600"
                >
                  {s}
                </span>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap gap-4 text-sm text-slate-500">
              <span className="flex items-center gap-1">
                <span className="font-medium text-accent-600">{project.skillMatch}%</span> match
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" /> {project.timeCommitment}
              </span>
              <span className="flex items-center gap-1">
                <Users className="h-4 w-4" />
                {project.ledBy === "faculty" ? "Faculty led" : "Student led"}
              </span>
              {project.facultyVerified && (
                <span className="flex items-center gap-1 text-accent-600">
                  <CheckCircle2 className="h-4 w-4" /> Verified
                </span>
              )}
            </div>
          </div>
          {joined ? (
            <span className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-accent-100 px-4 py-2 text-sm font-medium text-accent-700">
              <CheckCircle2 className="h-4 w-4" /> You joined
            </span>
          ) : (
            <Button variant="accent" size="md" onClick={onJoin}>
              Join
            </Button>
          )}
        </div>
      </Card>
    </motion.div>
  );
}

