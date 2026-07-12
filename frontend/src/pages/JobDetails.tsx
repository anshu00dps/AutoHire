import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useJob } from '../hooks/useJobs';
import { useSavedJobs } from '../hooks/useSavedJobs';
import { useApplyFlow } from '../context/ApplyFlowContext';
import { Avatar } from '../components/Avatar';
import { ScoreBadge } from '../components/ScoreBadge';
import { scoreTone } from '../lib/scoring';

type Tab = 'overview' | 'match' | 'resume' | 'cover';

const tabs: { key: Tab; label: string }[] = [
  { key: 'overview', label: 'Overview' },
  { key: 'match', label: 'Match Analysis' },
  { key: 'resume', label: 'Tailored Resume' },
  { key: 'cover', label: 'Cover Letter' },
];

const resumeLineWidths = [92, 78, 85, 60, 88, 72, 80];

export function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const job = useJob(id);
  const { isSaved, toggleSave } = useSavedJobs();
  const { startApply } = useApplyFlow();
  const [tab, setTab] = useState<Tab>('overview');

  if (!job) {
    return (
      <div className="mx-auto max-w-[820px] text-sm text-muted">
        Job not found. <button className="text-accent underline" onClick={() => navigate('/explorer')}>Back to Job Explorer</button>
      </div>
    );
  }

  const saved = isSaved(job.id);
  const tone = scoreTone(job.matchScore);

  return (
    <div className="mx-auto max-w-[820px]">
      <button
        onClick={() => navigate('/explorer')}
        className="mb-4.5 flex cursor-pointer items-center gap-1.75 border-none bg-transparent p-0 text-[12.5px] text-muted transition-colors hover:text-text"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
        Back to Job Explorer
      </button>

      <div className="mb-5.5 flex items-start gap-4">
        <Avatar label={job.avatar} bg={job.avatarBg} size={52} />
        <div className="min-w-0 flex-1">
          <div className="text-[21px] font-extrabold tracking-tight">{job.role}</div>
          <div className="mt-1 text-[13.5px] text-muted">
            {job.company} · {job.location} · ${job.salaryMin}k–${job.salaryMax}k
          </div>
          <div className="mt-0.75 font-mono text-xs text-subtle">
            {job.remote ? 'Remote' : 'On-site'} · via {job.source} · {job.posted}
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <ScoreBadge score={job.matchScore} size="lg" />
          <button
            onClick={() => toggleSave(job.id)}
            className="flex h-9.5 w-9.5 cursor-pointer items-center justify-center rounded-[9px] border border-white/8 bg-surface"
            aria-label={saved ? 'Unsave job' : 'Save job'}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill={saved ? '#6C5CE7' : 'none'} stroke={saved ? 'none' : '#726d82'} strokeWidth="2">
              <path d="M5 3h14v18l-7-5-7 5z" />
            </svg>
          </button>
          <button
            onClick={() => startApply(job.id)}
            className="cursor-pointer rounded-[9px] border-none bg-accent px-4.5 py-2.75 text-[13px] font-bold text-white transition-colors hover:bg-accent-hover"
          >
            Apply now
          </button>
        </div>
      </div>

      <div className="mb-6 flex gap-5.5 border-b border-white/8">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`cursor-pointer border-0 border-b-2 bg-transparent pb-3 text-[13.5px] font-semibold transition-colors ${
              tab === t.key ? 'border-accent text-text' : 'border-transparent text-muted hover:text-text'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <>
          <div className="mb-6.5 text-[14.5px] leading-relaxed text-[#c9c6d6]">{job.summary}</div>
          <div className="mb-3 text-sm font-bold">Responsibilities</div>
          <div className="mb-6.5 flex flex-col gap-2.25">
            {job.responsibilities.map((r) => (
              <div key={r} className="flex gap-2.5 text-[13.5px] leading-snug text-[#c9c6d6]">
                <span className="shrink-0 text-accent">—</span>
                {r}
              </div>
            ))}
          </div>
          <div className="mb-3 text-sm font-bold">Requirements</div>
          <div className="flex flex-col gap-2.25">
            {job.requirements.map((r) => (
              <div key={r} className="flex gap-2.5 text-[13.5px] leading-snug text-[#c9c6d6]">
                <span className="shrink-0 text-accent">—</span>
                {r}
              </div>
            ))}
          </div>
        </>
      )}

      {tab === 'match' && (
        <>
          <div className="mb-7 flex items-center gap-6">
            <div
              className="flex h-[76px] w-[76px] items-center justify-center rounded-full"
              style={{ background: `conic-gradient(${tone.color} ${job.matchScore}%, #262430 0)` }}
            >
              <div className="flex h-[62px] w-[62px] items-center justify-center rounded-full bg-bg font-mono text-[19px] font-bold" style={{ color: tone.color }}>
                {job.matchScore}%
              </div>
            </div>
            <div className="text-[13.5px] leading-relaxed text-muted">
              Match Agent compared this role's requirements against your resume and embedding history. Scores above 85% indicate strong alignment across skills and seniority.
            </div>
          </div>
          <div className="mb-3 text-sm font-bold">Your strengths</div>
          <div className="mb-6 flex flex-wrap gap-2">
            {job.strengths.map((st) => (
              <div key={st} className="rounded-lg bg-success/14 px-3 py-1.75 text-[12.5px] text-success">
                {st}
              </div>
            ))}
          </div>
          <div className="mb-3 text-sm font-bold">Missing skills</div>
          <div className="flex flex-wrap gap-2">
            {job.missing.map((ms) => (
              <div key={ms} className="rounded-lg bg-warning/14 px-3 py-1.75 text-[12.5px] text-warning">
                {ms}
              </div>
            ))}
          </div>
        </>
      )}

      {tab === 'resume' && (
        <>
          <div className="mb-3.5 flex items-center justify-between">
            <div className="text-[13px] text-muted">
              Reordered to foreground relevant experience for {job.company}. Nothing fabricated.
            </div>
            <button className="shrink-0 cursor-pointer rounded-lg border border-white/8 bg-surface-2 px-3.25 py-2 text-[12.5px] font-semibold text-[#c9c6d6]">
              Regenerate
            </button>
          </div>
          <div className="rounded-2xl border border-white/8 bg-surface px-7 py-6.5">
            <div className="mb-1 text-sm font-extrabold text-text">{'Alex Rivera — Tailored Resume'}</div>
            <div className="mb-5 font-mono text-[11px] text-subtle">
              Generated for {job.role} · {job.company}
            </div>
            <div className="flex flex-col gap-2.75">
              {resumeLineWidths.map((width, i) => (
                <div key={i} className="h-2 rounded bg-[#322f3d]" style={{ width: `${width}%` }} />
              ))}
            </div>
          </div>
        </>
      )}

      {tab === 'cover' && (
        <>
          <div className="mb-3.5 flex justify-end gap-2">
            <button className="cursor-pointer rounded-lg border border-white/8 bg-surface-2 px-3.25 py-2 text-[12.5px] font-semibold text-[#c9c6d6]">
              Copy
            </button>
            <button className="cursor-pointer rounded-lg border border-white/8 bg-surface-2 px-3.25 py-2 text-[12.5px] font-semibold text-[#c9c6d6]">
              Regenerate
            </button>
          </div>
          <div className="rounded-2xl border border-white/8 bg-surface px-7 py-6.5 text-sm leading-relaxed text-[#c9c6d6]">
            {job.coverLetter}
          </div>
        </>
      )}
    </div>
  );
}
