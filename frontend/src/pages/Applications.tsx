import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApplications } from '../hooks/useApplications';
import { useJobs } from '../hooks/useJobs';
import { Avatar } from '../components/Avatar';
import { StatusBadge } from '../components/StatusBadge';
import type { ApplicationStatus } from '../data/types';

const statuses: (ApplicationStatus | 'All')[] = ['All', 'Applied', 'Interview', 'Offer', 'Rejected'];

export function Applications() {
  const navigate = useNavigate();
  const applications = useApplications();
  const jobs = useJobs();
  const [filter, setFilter] = useState<ApplicationStatus | 'All'>('All');

  const jobById = useMemo(() => new Map(jobs.map((j) => [j.id, j])), [jobs]);

  const filteredApplications = useMemo(
    () => (filter === 'All' ? applications : applications.filter((a) => a.status === filter)),
    [applications, filter],
  );

  return (
    <div className="mx-auto max-w-[1180px]">
      <div className="mb-5">
        <div className="whitespace-nowrap text-[23px] font-extrabold tracking-tight">Applications</div>
        <div className="mt-0.75 text-[13px] text-subtle">{applications.length} tracked applications</div>
      </div>

      <div className="mb-5 flex flex-wrap gap-2">
        {statuses.map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`cursor-pointer rounded-full px-3.25 py-1.5 text-xs font-medium transition-colors ${
              s === filter ? 'bg-accent text-white' : 'border border-white/8 bg-surface text-muted hover:border-accent/40'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-surface">
        <div className="grid grid-cols-[2.2fr_1fr_1fr_1.4fr_1.6fr] gap-2.5 border-b border-white/6 px-5 py-3 text-[11px] uppercase tracking-wide text-subtle">
          <div>Role &amp; Company</div>
          <div>Applied</div>
          <div>Status</div>
          <div>Resume</div>
          <div>Next Step</div>
        </div>
        {filteredApplications.map((app) => {
          const job = jobById.get(app.jobId);
          if (!job) return null;
          return (
            <div
              key={app.id}
              onClick={() => navigate(`/jobs/${job.id}`)}
              className="grid cursor-pointer grid-cols-[2.2fr_1fr_1fr_1.4fr_1.6fr] items-center gap-2.5 border-b border-white/5 px-5 py-3.5 transition-colors hover:bg-[#232129]"
            >
              <div className="flex min-w-0 items-center gap-3">
                <Avatar label={job.avatar} bg={job.avatarBg} size={32} />
                <div className="min-w-0">
                  <div className="truncate text-[13px] font-semibold">{job.role}</div>
                  <div className="text-[11.5px] text-subtle">{job.company}</div>
                </div>
              </div>
              <div className="font-mono text-[12.5px] text-muted">{app.appliedDate}</div>
              <div>
                <StatusBadge status={app.status} />
              </div>
              <div className="truncate text-xs text-muted">{app.resumeLabel}</div>
              <div className="text-xs text-muted">{app.nextStep}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
