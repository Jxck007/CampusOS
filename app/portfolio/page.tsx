"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  Code2,
  Award,
  Plus,
  X,
  FileText,
  User,
  GraduationCap,
  Briefcase,
  Mail,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { MOCK_PORTFOLIO_PROJECTS } from "@/lib/mockData";

const DEFAULT_SKILLS = [
  "Next.js",
  "TypeScript",
  "Python",
  "Machine Learning",
  "React",
  "Data Science",
  "Pandas",
  "TensorFlow",
];

interface Project {
  id: string;
  title: string;
  description: string;
  skills: string[];
  year: string;
  link?: string;
}

interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
}

interface Education {
  id: string;
  degree: string;
  school: string;
  year: string;
}

export default function PortfolioPage() {
  const [name, setName] = useState("Your Name");
  const [email, setEmail] = useState("you@email.com");
  const [summary, setSummary] = useState(
    "Passionate developer with experience in full-stack development. Eager to contribute to impactful projects."
  );
  const [skills, setSkills] = useState<string[]>(DEFAULT_SKILLS);
  const [editingSkill, setEditingSkill] = useState<number | null>(null);
  const [editValue, setEditValue] = useState("");
  const [newSkill, setNewSkill] = useState("");
  const [projects, setProjects] = useState<Project[]>(
    MOCK_PORTFOLIO_PROJECTS.map((p) => ({
      id: p.id,
      title: p.title,
      description: "",
      skills: p.skills,
      year: p.year,
    }))
  );
  const [experiences, setExperiences] = useState<Experience[]>([
    {
      id: "1",
      role: "Software Developer Intern",
      company: "Tech Corp",
      period: "2024",
      description: "Built features for web applications. Collaborated with cross-functional teams.",
    },
  ]);
  const [educations, setEducations] = useState<Education[]>([
    {
      id: "1",
      degree: "B.Tech in Computer Science",
      school: "University Name",
      year: "2020–2024",
    },
  ]);
  const [generated, setGenerated] = useState(false);

  const updateSkill = (index: number, value: string) => {
    setEditingSkill(null);
    setEditValue("");
    if (!value.trim()) {
      setSkills((prev) => prev.filter((_, i) => i !== index));
      return;
    }
    setSkills((prev) => {
      const next = [...prev];
      next[index] = value.trim();
      return next;
    });
  };

  const removeSkill = (index: number) => {
    setSkills((prev) => prev.filter((_, i) => i !== index));
    setEditingSkill(null);
  };

  const addSkill = () => {
    if (!newSkill.trim()) return;
    setSkills((prev) => [...prev, newSkill.trim()]);
    setNewSkill("");
  };

  const addProject = () => {
    setProjects((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        title: "New Project",
        description: "",
        skills: [],
        year: new Date().getFullYear().toString(),
      },
    ]);
  };

  const updateProject = (id: string, field: keyof Project, value: string | string[]) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, [field]: value } : p))
    );
  };

  const removeProject = (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
  };

  const addExperience = () => {
    setExperiences((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        role: "",
        company: "",
        period: "",
        description: "",
      },
    ]);
  };

  const updateExperience = (id: string, field: keyof Experience, value: string) => {
    setExperiences((prev) =>
      prev.map((e) => (e.id === id ? { ...e, [field]: value } : e))
    );
  };

  const removeExperience = (id: string) => {
    setExperiences((prev) => prev.filter((e) => e.id !== id));
  };

  const addEducation = () => {
    setEducations((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        degree: "",
        school: "",
        year: "",
      },
    ]);
  };

  const updateEducation = (id: string, field: keyof Education, value: string) => {
    setEducations((prev) =>
      prev.map((e) => (e.id === id ? { ...e, [field]: value } : e))
    );
  };

  const removeEducation = (id: string) => {
    setEducations((prev) => prev.filter((e) => e.id !== id));
  };

  const handleGenerate = () => setGenerated(true);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-6 text-2xl font-bold text-slate-900 sm:text-3xl">
        Portfolio Builder
      </h1>
      <p className="mb-8 text-slate-600">
        Build a professional portfolio. Edit all sections, then generate a polished resume-style layout.
      </p>

      <AnimatePresence mode="wait">
        {generated ? (
          <motion.div
            key="portfolio-view"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
          >
            <div className="rounded-xl border-2 border-slate-200 bg-white p-8 shadow-lg print:shadow-none">
              <header className="border-b border-slate-200 pb-6 mb-6">
                <h1 className="text-3xl font-bold text-primary-800">{name}</h1>
                <p className="text-slate-600 mt-1 flex items-center gap-2">
                  <Mail className="h-4 w-4" /> {email}
                </p>
                <p className="text-slate-600 mt-3 text-sm leading-relaxed">
                  {summary}
                </p>
              </header>

              <section className="mb-6">
                <h2 className="text-lg font-bold text-primary-700 flex items-center gap-2 mb-3 pb-2 border-b border-slate-200">
                  <Code2 className="h-5 w-5" /> Skills
                </h2>
                <div className="flex flex-wrap gap-2">
                  {skills.map((s) => (
                    <span
                      key={s}
                      className="rounded-lg bg-primary-50 px-3 py-1.5 text-sm font-medium text-primary-700"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </section>

              <section className="mb-6">
                <h2 className="text-lg font-bold text-primary-700 flex items-center gap-2 mb-3 pb-2 border-b border-slate-200">
                  <Briefcase className="h-5 w-5" /> Experience
                </h2>
                <ul className="space-y-4">
                  {experiences.map((e) => (
                    <li key={e.id}>
                      <h3 className="font-semibold text-slate-900">{e.role}</h3>
                      <p className="text-sm text-slate-600">
                        {e.company} · {e.period}
                      </p>
                      {e.description && (
                        <p className="text-sm text-slate-600 mt-1">{e.description}</p>
                      )}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="mb-6">
                <h2 className="text-lg font-bold text-primary-700 flex items-center gap-2 mb-3 pb-2 border-b border-slate-200">
                  <GraduationCap className="h-5 w-5" /> Education
                </h2>
                <ul className="space-y-3">
                  {educations.map((e) => (
                    <li key={e.id}>
                      <h3 className="font-semibold text-slate-900">{e.degree}</h3>
                      <p className="text-sm text-slate-600">
                        {e.school} · {e.year}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="text-lg font-bold text-primary-700 flex items-center gap-2 mb-3 pb-2 border-b border-slate-200">
                  <Award className="h-5 w-5" /> Projects
                </h2>
                <ul className="space-y-4">
                  {projects.map((p) => (
                    <li key={p.id} className="rounded-lg border border-slate-100 p-4">
                      <h3 className="font-semibold text-slate-900">{p.title}</h3>
                      <p className="text-sm text-slate-500">{p.year}</p>
                      {p.description && (
                        <p className="text-sm text-slate-600 mt-1">{p.description}</p>
                      )}
                      <div className="mt-2 flex flex-wrap gap-2">
                        {p.skills.map((s) => (
                          <span
                            key={s}
                            className="rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-600"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
            <button
              onClick={() => setGenerated(false)}
              className="rounded-lg border-2 border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
            >
              Edit portfolio
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="edit-view"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="space-y-8"
          >
            <Card hover={false}>
              <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2 mb-4">
                <User className="h-5 w-5 text-primary-600" />
                About
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Summary
                  </label>
                  <textarea
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    rows={3}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                  />
                </div>
              </div>
            </Card>

            <Card hover={false}>
              <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2 mb-4">
                <Code2 className="h-5 w-5 text-primary-600" />
                Skills — click to edit
              </h2>
              <div className="flex flex-wrap gap-2 items-center">
                {skills.map((s, i) => (
                  <span key={`${s}-${i}`} className="flex items-center gap-1">
                    {editingSkill === i ? (
                      <input
                        type="text"
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") updateSkill(i, editValue);
                          if (e.key === "Escape") {
                            setEditingSkill(null);
                            setEditValue("");
                          }
                        }}
                        onBlur={() => updateSkill(i, editValue)}
                        autoFocus
                        className="rounded-lg border-2 border-primary-500 px-2 py-1 text-sm w-28 focus:outline-none focus:ring-1 focus:ring-primary-500"
                      />
                    ) : (
                      <button
                        onClick={() => {
                          setEditingSkill(i);
                          setEditValue(s);
                        }}
                        className="rounded-lg bg-primary-50 px-3 py-1.5 text-sm font-medium text-primary-700 hover:bg-primary-100 transition-colors"
                      >
                        {s}
                      </button>
                    )}
                    <button
                      onClick={() => removeSkill(i)}
                      className="rounded p-0.5 text-slate-400 hover:text-red-600 hover:bg-red-50"
                      aria-label="Remove"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </span>
                ))}
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && addSkill()}
                    placeholder="Add skill"
                    className="rounded-lg border border-slate-300 px-2 py-1.5 text-sm w-28 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                  />
                  <button
                    onClick={addSkill}
                    className="rounded-lg bg-accent-100 p-1.5 text-accent-700 hover:bg-accent-200"
                    aria-label="Add"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </Card>

            <Card hover={false}>
              <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2 mb-4">
                <Briefcase className="h-5 w-5 text-accent-600" />
                Experience
              </h2>
              <ul className="space-y-4">
                {experiences.map((e) => (
                  <li
                    key={e.id}
                    className="rounded-lg border border-slate-200 bg-slate-50/50 p-4 space-y-3"
                  >
                    <input
                      type="text"
                      value={e.role}
                      onChange={(ev) => updateExperience(e.id, "role", ev.target.value)}
                      placeholder="Role"
                      className="w-full rounded border border-slate-300 px-2 py-1.5 text-sm font-medium"
                    />
                    <input
                      type="text"
                      value={e.company}
                      onChange={(ev) => updateExperience(e.id, "company", ev.target.value)}
                      placeholder="Company"
                      className="w-full rounded border border-slate-300 px-2 py-1.5 text-sm"
                    />
                    <input
                      type="text"
                      value={e.period}
                      onChange={(ev) => updateExperience(e.id, "period", ev.target.value)}
                      placeholder="Period (e.g. 2024)"
                      className="w-full rounded border border-slate-300 px-2 py-1.5 text-sm"
                    />
                    <textarea
                      value={e.description}
                      onChange={(ev) => updateExperience(e.id, "description", ev.target.value)}
                      placeholder="Description"
                      rows={2}
                      className="w-full rounded border border-slate-300 px-2 py-1.5 text-sm"
                    />
                    <button
                      onClick={() => removeExperience(e.id)}
                      className="text-sm text-red-600 hover:underline"
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
              <button
                onClick={addExperience}
                className="mt-2 flex items-center gap-2 text-sm font-medium text-primary-600 hover:text-primary-700"
              >
                <Plus className="h-4 w-4" /> Add experience
              </button>
            </Card>

            <Card hover={false}>
              <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2 mb-4">
                <GraduationCap className="h-5 w-5 text-accent-600" />
                Education
              </h2>
              <ul className="space-y-4">
                {educations.map((e) => (
                  <li
                    key={e.id}
                    className="rounded-lg border border-slate-200 bg-slate-50/50 p-4 space-y-2"
                  >
                    <input
                      type="text"
                      value={e.degree}
                      onChange={(ev) => updateEducation(e.id, "degree", ev.target.value)}
                      placeholder="Degree"
                      className="w-full rounded border border-slate-300 px-2 py-1.5 text-sm font-medium"
                    />
                    <input
                      type="text"
                      value={e.school}
                      onChange={(ev) => updateEducation(e.id, "school", ev.target.value)}
                      placeholder="School"
                      className="w-full rounded border border-slate-300 px-2 py-1.5 text-sm"
                    />
                    <input
                      type="text"
                      value={e.year}
                      onChange={(ev) => updateEducation(e.id, "year", ev.target.value)}
                      placeholder="Year"
                      className="w-full rounded border border-slate-300 px-2 py-1.5 text-sm"
                    />
                    <button
                      onClick={() => removeEducation(e.id)}
                      className="text-sm text-red-600 hover:underline"
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
              <button
                onClick={addEducation}
                className="mt-2 flex items-center gap-2 text-sm font-medium text-primary-600 hover:text-primary-700"
              >
                <Plus className="h-4 w-4" /> Add education
              </button>
            </Card>

            <Card hover={false}>
              <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2 mb-4">
                <Award className="h-5 w-5 text-accent-600" />
                Projects
              </h2>
              <ul className="space-y-4">
                {projects.map((p) => (
                  <li
                    key={p.id}
                    className="rounded-lg border border-slate-200 bg-slate-50/50 p-4 space-y-2"
                  >
                    <input
                      type="text"
                      value={p.title}
                      onChange={(ev) => updateProject(p.id, "title", ev.target.value)}
                      placeholder="Project title"
                      className="w-full rounded border border-slate-300 px-2 py-1.5 text-sm font-medium"
                    />
                    <input
                      type="text"
                      value={p.year}
                      onChange={(ev) => updateProject(p.id, "year", ev.target.value)}
                      placeholder="Year"
                      className="w-full rounded border border-slate-300 px-2 py-1.5 text-sm"
                    />
                    <textarea
                      value={p.description}
                      onChange={(ev) => updateProject(p.id, "description", ev.target.value)}
                      placeholder="Description"
                      rows={2}
                      className="w-full rounded border border-slate-300 px-2 py-1.5 text-sm"
                    />
                    <input
                      type="text"
                      value={p.skills.join(", ")}
                      onChange={(ev) =>
                        updateProject(
                          p.id,
                          "skills",
                          ev.target.value.split(",").map((s) => s.trim()).filter(Boolean)
                        )
                      }
                      placeholder="Skills (comma-separated)"
                      className="w-full rounded border border-slate-300 px-2 py-1.5 text-sm"
                    />
                    <button
                      onClick={() => removeProject(p.id)}
                      className="text-sm text-red-600 hover:underline"
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
              <button
                onClick={addProject}
                className="mt-2 flex items-center gap-2 text-sm font-medium text-primary-600 hover:text-primary-700"
              >
                <Plus className="h-4 w-4" /> Add project
              </button>
            </Card>

            <Card hover={false}>
              <h2 className="text-lg font-semibold text-slate-900 mb-2">
                Generate portfolio
              </h2>
              <p className="text-sm text-slate-500 mb-4">
                Review your sections above, then generate a professional portfolio layout.
              </p>
              <button
                onClick={handleGenerate}
                className="inline-flex items-center gap-2 rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-primary-700 transition-colors"
              >
                <FileText className="h-4 w-4" />
                Generate portfolio
              </button>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
