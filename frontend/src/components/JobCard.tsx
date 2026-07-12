import { useNavigate } from 'react-router-dom';
import type { Job } from '../data/types';
import { Avatar } from './Avatar';
import { ScoreBadge } from './ScoreBadge';
import { useApplyFlow } from '../context/ApplyFlowContext';
import { useSavedJobs } from '../hooks/useSavedJobs';

export function JobCard({ job }: { job: Job }) {
  const navigate = useNavigate();
  const { isSaved, toggleSave } = useSavedJobs();
  const { startApply } = useApplyFlow();
  const saved = isSaved(job.id);

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-4.5 transition-colors hover:border-accent/35">
      <div className="flex items-start gap-3">
        <Avatar label={job.avatar} bg={job.avatarBg} size={42} />
        <div className="min-w-0 flex-1">
          <div className="text-[14.5px] font-bold">{job.role}</div>
          <div className="mt-0.5 text-[12.5px] text-muted">
            {job.company} · {job.location}
          </div>
        </div>
        <button
          onClick={() => toggleSave(job.id)}
          className="shrink-0 cursor-pointer border-none bg-transparent p-0.5"
          aria-label={saved ? 'Unsave job' : 'Save job'}
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill={saved ? '#6C5CE7' : 'none'} stroke={saved ? 'none' : '#726d82'} strokeWidth="2">
            <path d="M5 3h14v18l-7-5-7 5z" />
          </svg>
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {job.tags.map((tag) => (
          <div key={tag} className="rounded-md bg-surface-2 px-2.5 py-1 text-[11px] text-[#c9c6d6]">
            {tag}
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between text-xs text-subtle">
        <span>
          ${job.salaryMin}k–${job.salaryMax}k · {job.remote ? 'Remote' : 'On-site'}
        </span>
        <span className="font-mono">{job.posted}</span>
      </div>

      <div className="flex items-center gap-2 border-t border-border pt-1.5">
        <ScoreBadge score={job.matchScore} />
        <div className="flex-1" />
        <button
          onClick={() => navigate(`/jobs/${job.id}`)}
          className="cursor-pointer rounded-lg border border-border-strong bg-surface-2 px-3.5 py-2 text-[12.5px] font-semibold text-[#c9c6d6] transition-colors hover:border-accent/50"
        >
          View
        </button>
        <button
          onClick={() => startApply(job.id)}
          className="cursor-pointer rounded-lg border-none bg-accent px-3.5 py-2 text-[12.5px] font-bold text-white transition-colors hover:bg-accent-hover"
        >
          Apply
        </button>
      </div>
    </div>
  );
}
