"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Zap, Search, Calendar, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { MOCK_IMPACT_STATS } from "@/lib/mockData";

const FEATURE_IMAGES = [
  "https://picsum.photos/600/300?random=1",
  "https://picsum.photos/600/300?random=2",
  "https://picsum.photos/600/300?random=3",
];

const features = [
  {
    title: "Resume Analysis",
    subtitle: "AI-powered",
    description: "Upload your resume. Get personalized skill recommendations to improve your chances of landing a job and getting selected.",
    icon: Zap,
    color: "text-accent-600",
    bg: "bg-accent-50",
    image: FEATURE_IMAGES[0],
  },
  {
    title: "Skill Recommendations",
    subtitle: "Learn more",
    description: "AI analyzes your resume and recommends skills to learn for better job placement and career growth.",
    icon: Search,
    color: "text-primary-600",
    bg: "bg-primary-50",
    image: FEATURE_IMAGES[1],
  },
  {
    title: "Portfolio Builder",
    subtitle: "Professional",
    description: "Build a polished portfolio with editable skills, projects, experience, and education. Generate a resume-style layout.",
    icon: Calendar,
    color: "text-accent-600",
    bg: "bg-accent-50",
    image: FEATURE_IMAGES[2],
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-primary-100/80 via-primary-50/60 to-white px-4 pt-16 pb-24 sm:px-6 lg:px-8">
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-bold tracking-tight text-primary-900 sm:text-5xl lg:text-6xl"
          >
            From Admission to Graduation — Powered by AI
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-6 text-lg text-slate-600 sm:text-xl max-w-2xl mx-auto"
          >
            Upload your resume, get AI-powered skill recommendations, and build a professional portfolio to land your dream job.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <Button href="/login" variant="primary" size="lg">
              Sign in
            </Button>
            <Button href="/login" variant="outline" size="lg">
              Sign up
            </Button>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-3">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <Card hover>
                  <div className="relative h-40 w-full overflow-hidden rounded-lg bg-slate-100">
                    <Image
                      src={f.image}
                      alt={f.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                      unoptimized
                    />
                    <div className={`absolute right-2 top-2 inline-flex rounded-lg p-2 ${f.bg} ${f.color} shadow`}>
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">
                    {f.title}
                    <span className="ml-2 text-sm font-medium text-accent-600">
                      ({f.subtitle})
                    </span>
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">{f.description}</p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="border-t border-slate-200 bg-slate-50/80 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-12 sm:gap-16">
            {MOCK_IMPACT_STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-3"
              >
                <BarChart3 className="h-8 w-8 text-primary-600" />
                <div>
                  <p className="text-2xl font-bold text-primary-700">{stat.value}</p>
                  <p className="text-sm text-slate-600">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 py-8">
        <div className="mx-auto max-w-7xl px-4 text-center text-sm text-slate-500 sm:px-6 lg:px-8">
          CampusOS AI — Hackathon Demo. Built with Next.js, Tailwind, and Framer Motion.
        </div>
      </footer>
    </div>
  );
}
