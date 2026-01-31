export type UserRole = "prospective" | "student" | "faculty" | "admin";

export interface Project {
  id: string;
  title: string;
  description: string;
  skillMatch: number;
  timeCommitment: string;
  ledBy: "faculty" | "student";
  skills: string[];
  facultyVerified?: boolean;
}

export interface ClassSchedule {
  id: string;
  subject: string;
  time: string;
  room: string;
  instructor: string;
}

export interface AttendanceSubject {
  subject: string;
  attended: number;
  total: number;
  percent: number;
  warning?: boolean;
}

export interface AdmissionStage {
  id: string;
  label: string;
  status: "completed" | "current" | "pending";
  date?: string;
}

export interface FeedItem {
  id: string;
  type: "project" | "announcement" | "opportunity";
  title: string;
  excerpt: string;
  recommended?: boolean;
  saved?: boolean;
  joined?: boolean;
}

export interface SkillListing {
  id: string;
  name: string;
  offeredBy: string;
  rating: number;
  requestCount: number;
  isOffer: boolean;
}

export interface PortfolioProject {
  id: string;
  title: string;
  skills: string[];
  facultyVerified: boolean;
  year: string;
}

export interface Application {
  id: string;
  name: string;
  program: string;
  status: string;
  aiScore?: number;
  submittedAt: string;
}
