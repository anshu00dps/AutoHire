import type { ActivityItem, CompanyInsight, FunnelStage, SkillGap, TrendPoint } from './types';

export const mockActivity: ActivityItem[] = [
  { id: 'ac1', text: 'Match Agent scored Fathom AI role at 92%', time: '2h ago' },
  { id: 'ac2', text: 'Resume Agent generated tailored variant for Nimbus Data', time: '5h ago' },
  { id: 'ac3', text: 'Interview scheduled with Fathom AI', time: '1d ago' },
  { id: 'ac4', text: 'Applied to Northwind Cloud', time: '1d ago' },
  { id: 'ac5', text: 'New offer received from Solstice Health', time: '3d ago' },
];

export const mockTrend: TrendPoint[] = [
  { label: 'Feb', score: 62 },
  { label: 'Mar', score: 68 },
  { label: 'Apr', score: 71 },
  { label: 'May', score: 75 },
  { label: 'Jun', score: 79 },
  { label: 'Jul', score: 81 },
];

export const mockFunnel: FunnelStage[] = [
  { stage: 'Applied', count: 24 },
  { stage: 'Screening', count: 14 },
  { stage: 'Interview', count: 6 },
  { stage: 'Offer', count: 2 },
];

export const mockSkillsGap: SkillGap[] = [
  { skill: 'Kubernetes', count: 5 },
  { skill: 'GraphQL', count: 4 },
  { skill: 'System Design', count: 3 },
  { skill: 'Terraform', count: 3 },
  { skill: 'Go', count: 2 },
];

export const mockCompanyInsights: CompanyInsight[] = [
  { company: 'Fathom AI', avatar: 'FA', avatarBg: '#6C5CE7', note: '1 interviewing' },
  { company: 'Northwind Cloud', avatar: 'NC', avatarBg: '#4ea1f0', note: 'Awaiting response' },
  { company: 'Ridgeline Robotics', avatar: 'RR', avatarBg: '#e8b23d', note: 'Awaiting response' },
  { company: 'Solstice Health', avatar: 'SH', avatarBg: '#4ea1f0', note: 'Offer received' },
  { company: 'Nimbus Data', avatar: 'ND', avatarBg: '#6C5CE7', note: 'Final round' },
  { company: 'Vantage Systems', avatar: 'VS', avatarBg: '#34c78e', note: 'Rejected' },
];
