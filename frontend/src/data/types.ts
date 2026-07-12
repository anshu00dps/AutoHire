export interface Job {
  id: string;
  company: string;
  avatar: string;
  avatarBg: string;
  role: string;
  location: string;
  remote: boolean;
  category: string;
  salaryMin: number;
  salaryMax: number;
  tags: string[];
  matchScore: number;
  source: string;
  posted: string;
  postedRank: number;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  strengths: string[];
  missing: string[];
  coverLetter: string;
}

export type ApplicationStatus = 'Applied' | 'Interview' | 'Offer' | 'Rejected';

export interface Application {
  id: string;
  jobId: string;
  status: ApplicationStatus;
  appliedDate: string;
  resumeLabel: string;
  nextStep: string;
}

export type ResumeTag = 'Base' | 'Tailored';

export interface ResumeVersion {
  id: string;
  name: string;
  tag: ResumeTag;
  createdAt: string;
  size: string;
}

export interface ActivityItem {
  id: string;
  text: string;
  time: string;
}

export interface TrendPoint {
  label: string;
  score: number;
}

export interface FunnelStage {
  stage: string;
  count: number;
}

export interface SkillGap {
  skill: string;
  count: number;
}

export interface CompanyInsight {
  company: string;
  avatar: string;
  avatarBg: string;
  note: string;
}

export interface AskAnswer {
  text: string;
  steps: { n: string; text: string }[];
  sources: { label: string; jobId: string | null }[];
}

export interface Settings {
  host: string;
  ollamaStatus: 'connected' | 'checking' | 'disconnected';
  chatModel: string;
  temperature: number;
  tone: 'Professional' | 'Friendly' | 'Direct';
  neverFabricate: boolean;
  requireApproval: boolean;
  profileName: string;
  profileEmail: string;
}
