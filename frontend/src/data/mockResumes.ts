import type { ResumeVersion } from './types';

export const mockResumeVersions: ResumeVersion[] = [
  { id: 'r1', name: 'Base Resume', tag: 'Base', createdAt: 'Jun 1', size: '142 KB' },
  { id: 'r2', name: 'Tailored — Fathom AI', tag: 'Tailored', createdAt: 'Jun 17', size: '138 KB' },
  { id: 'r3', name: 'Tailored — Solstice', tag: 'Tailored', createdAt: 'May 29', size: '140 KB' },
  { id: 'r4', name: 'Tailored — Ridgeline', tag: 'Tailored', createdAt: 'Jun 27', size: '139 KB' },
  { id: 'r5', name: 'Tailored — Nimbus', tag: 'Tailored', createdAt: 'Jun 21', size: '141 KB' },
  { id: 'r6', name: 'Tailored — Northwind', tag: 'Tailored', createdAt: 'Jun 30', size: '137 KB' },
];

export const resumeDiffLines = [
  'Reordered "LangGraph Orchestration" project above "Internal Tooling" to lead with agentic work',
  'Expanded bullet on local LLM serving with Ollama-specific detail',
  'Trimmed unrelated growth-analytics bullet from base resume',
  'Adjusted summary line to foreground backend + AI orchestration experience',
];
