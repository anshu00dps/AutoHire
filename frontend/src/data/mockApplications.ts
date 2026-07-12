import type { Application } from './types';

export const mockApplications: Application[] = [
  { id: 'a1', jobId: 'j1', status: 'Interview', appliedDate: 'Jun 18', resumeLabel: 'Tailored — Fathom AI', nextStep: 'Tech interview scheduled Jul 10' },
  { id: 'a2', jobId: 'j3', status: 'Applied', appliedDate: 'Jun 28', resumeLabel: 'Tailored — Ridgeline', nextStep: 'Awaiting response' },
  { id: 'a3', jobId: 'j7', status: 'Offer', appliedDate: 'May 30', resumeLabel: 'Tailored — Solstice', nextStep: 'Review offer by Jul 12' },
  { id: 'a4', jobId: 'j5', status: 'Rejected', appliedDate: 'May 20', resumeLabel: 'Base Resume', nextStep: '—' },
  { id: 'a5', jobId: 'j2', status: 'Applied', appliedDate: 'Jul 1', resumeLabel: 'Tailored — Northwind', nextStep: 'Awaiting response' },
  { id: 'a6', jobId: 'j10', status: 'Interview', appliedDate: 'Jun 22', resumeLabel: 'Tailored — Nimbus', nextStep: 'Final round Jul 15' },
];
