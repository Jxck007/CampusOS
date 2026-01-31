import type {
  Project,
  ClassSchedule,
  AttendanceSubject,
  AdmissionStage,
  FeedItem,
  SkillListing,
  PortfolioProject,
  Application,
} from "./types";

export const MOCK_PROJECTS: Project[] = [
  {
    id: "1",
    title: "ML for Campus Energy Optimization",
    description: "Build predictive models to optimize building HVAC and lighting.",
    skillMatch: 92,
    timeCommitment: "8–10 hrs/week",
    ledBy: "faculty",
    skills: ["Python", "TensorFlow", "Data Science"],
    facultyVerified: true,
  },
  {
    id: "2",
    title: "Student Portal Mobile App",
    description: "React Native app for course registration and campus map.",
    skillMatch: 88,
    timeCommitment: "6–8 hrs/week",
    ledBy: "student",
    skills: ["React Native", "TypeScript", "API"],
  },
  {
    id: "3",
    title: "NLP for Course Recommendations",
    description: "Recommend courses based on syllabus and student interests.",
    skillMatch: 78,
    timeCommitment: "10–12 hrs/week",
    ledBy: "faculty",
    skills: ["NLP", "Python", "ML"],
    facultyVerified: true,
  },
];

export const MOCK_CLASS_SCHEDULE: ClassSchedule[] = [
  { id: "1", subject: "Data Structures", time: "9:00 AM", room: "Hall 201", instructor: "Dr. Smith" },
  { id: "2", subject: "Machine Learning", time: "11:00 AM", room: "Lab 3", instructor: "Prof. Lee" },
  { id: "3", subject: "Web Development", time: "2:00 PM", room: "Hall 105", instructor: "Dr. Patel" },
];

export const MOCK_ATTENDANCE: AttendanceSubject[] = [
  { subject: "Data Structures", attended: 24, total: 28, percent: 86 },
  { subject: "Machine Learning", attended: 20, total: 28, percent: 71 },
  { subject: "Web Development", attended: 26, total: 28, percent: 93 },
  { subject: "Algorithms", attended: 16, total: 28, percent: 57, warning: true },
];

export const MOCK_ADMISSION_STAGES: AdmissionStage[] = [
  { id: "1", label: "Submitted", status: "completed", date: "Jan 15, 2025" },
  { id: "2", label: "Documents Verified", status: "completed", date: "Jan 20, 2025" },
  { id: "3", label: "Faculty Review", status: "current" },
  { id: "4", label: "Decision", status: "pending" },
];

const FEED_IMAGES = [
  "https://picsum.photos/400/200?random=4",
  "https://picsum.photos/400/200?random=5",
  "https://picsum.photos/400/200?random=6",
];

export const MOCK_FEED: (FeedItem & { image?: string })[] = [
  {
    id: "1",
    type: "project",
    title: "AI Research Assistant",
    excerpt: "Join the NLP lab for a semester-long project on document summarization.",
    recommended: true,
    saved: false,
    joined: false,
    image: FEED_IMAGES[0],
  },
  {
    id: "2",
    type: "announcement",
    title: "Career Fair — March 12",
    excerpt: "50+ companies. Register by March 1 to secure interview slots.",
    recommended: false,
    saved: true,
    image: FEED_IMAGES[1],
  },
  {
    id: "3",
    type: "opportunity",
    title: "TA Position — Data Structures",
    excerpt: "Apply by Feb 15. 10 hrs/week, stipend included.",
    recommended: true,
    joined: false,
    image: FEED_IMAGES[2],
  },
];

export const MOCK_SKILLS_MARKETPLACE: SkillListing[] = [
  { id: "1", name: "React & Next.js", offeredBy: "Alex Chen", rating: 4.8, requestCount: 12, isOffer: true },
  { id: "2", name: "Python Tutoring", offeredBy: "Sam Wilson", rating: 4.9, requestCount: 8, isOffer: true },
  { id: "3", name: "UI/UX Review", offeredBy: "Jordan Kim", rating: 4.6, requestCount: 5, isOffer: false },
];

export const MOCK_PORTFOLIO_PROJECTS: PortfolioProject[] = [
  { id: "1", title: "CampusOS AI — Hackathon", skills: ["Next.js", "TypeScript", "AI"], facultyVerified: true, year: "2025" },
  { id: "2", title: "Attendance Predictor", skills: ["Python", "ML", "Pandas"], facultyVerified: true, year: "2024" },
];

export const MOCK_APPLICATIONS: Application[] = [
  { id: "1", name: "Jane Doe", program: "MS Computer Science", status: "Under Review", aiScore: 87, submittedAt: "Jan 25, 2025" },
  { id: "2", name: "John Smith", program: "MS Data Science", status: "Documents Pending", aiScore: 82, submittedAt: "Jan 24, 2025" },
  { id: "3", name: "Maria Garcia", program: "MS AI", status: "Accepted", aiScore: 94, submittedAt: "Jan 20, 2025" },
];

export const MOCK_IMPACT_STATS = [
  { label: "Resume analysis", value: "AI-powered" },
  { label: "Skill recommendations", value: "Personalized" },
  { label: "Portfolio builder", value: "Professional" },
];

export const MOCK_AI_CHATBOT_RESPONSES = [
  "Your application is currently under faculty review. Decisions are typically sent within 5–7 business days.",
  "You can track document status in the Admissions portal. All required documents have been received.",
  "For program-specific questions, you can email grad-admissions@campus.edu.",
];

export const MOCK_FACULTY_ANALYTICS = {
  totalStudents: 1240,
  engagementRate: 78,
  atRiskCount: 23,
  projectApplicants: 156,
};
