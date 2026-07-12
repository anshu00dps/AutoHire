import type { AskAnswer } from '../data/types';

/**
 * Canned-response stand-in for the future Planner Agent backend.
 * Swap this for a real API call once the FastAPI + LangGraph service exists.
 */
export function answerAskQuery(query: string): AskAnswer {
  const q = query.toLowerCase();

  if (q.includes('react') || q.includes('frontend')) {
    return {
      text: "Two roles line up well with your React experience: Solstice Health (88% match, design-systems focus) and Vantage Systems (74%, full-stack). Solstice is the stronger fit — your component architecture and accessibility work map directly onto their requirements.",
      steps: [
        { n: '01', text: 'Scanned saved + discovered jobs for frontend-weighted requirements' },
        { n: '02', text: 'Compared required skills against your resume embeddings' },
        { n: '03', text: 'Ranked by compatibility score' },
      ],
      sources: [
        { label: 'Solstice Health · 88%', jobId: 'j7' },
        { label: 'Vantage Systems · 74%', jobId: 'j5' },
      ],
    };
  }

  if (q.includes('low') || q.includes('fathom') || q.includes('why')) {
    return {
      text: 'Your match scores are pulled down mainly by two recurring gaps: Kubernetes/infra-scale experience and formal evaluation-harness work for ML systems. Both appear as missing skills on 4+ of your saved roles.',
      steps: [
        { n: '01', text: 'Aggregated missing-skill tags across saved + applied jobs' },
        { n: '02', text: 'Counted frequency per skill' },
        { n: '03', text: 'Surfaced the two highest-frequency gaps' },
      ],
      sources: [{ label: 'Skills gap · Analytics', jobId: null }],
    };
  }

  if (q.includes('resume') || q.includes('summary') || q.includes('pm') || q.includes('rewrite')) {
    return {
      text: "For a PM-leaning role, I'd reorder your summary to lead with quantitative impact and experimentation before technical depth. I can generate a tailored variant now from Resume Manager — I won't fabricate experience you don't have, only reframe what's there.",
      steps: [
        { n: '01', text: 'Loaded your base resume' },
        { n: '02', text: 'Identified transferable growth/analytics signals' },
        { n: '03', text: 'Drafted reordered summary (no fabricated content)' },
      ],
      sources: [{ label: 'Base Resume', jobId: null }],
    };
  }

  return {
    text: 'Based on your current saved jobs, Fathom AI (92%) remains your strongest match. Your recent activity shows steady improvement — average match score is up 19 points over the last five months.',
    steps: [
      { n: '01', text: 'Reviewed saved and applied jobs' },
      { n: '02', text: 'Cross-referenced with match-score history' },
      { n: '03', text: 'Summarized current standing' },
    ],
    sources: [{ label: 'Fathom AI · 92%', jobId: 'j1' }],
  };
}

export const askSuggestionChips = [
  'Which roles fit my React experience?',
  'Why are some of my match scores low?',
  'Rewrite my summary for a PM role',
];

export const dashboardAiInsight =
  "Your average match score is up 19 points since February. Fathom AI (92%) remains your strongest lead — consider following up given the Jul 10 interview.";
