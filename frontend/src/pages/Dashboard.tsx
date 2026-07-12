import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { StatCard } from '../components/StatCard';
import { Avatar } from '../components/Avatar';
import { ScoreBadge } from '../components/ScoreBadge';
import { useJobs } from '../hooks/useJobs';
import { useApplications } from '../hooks/useApplications';
import { useSavedJobs } from '../hooks/useSavedJobs';
import { useSettings } from '../hooks/useSettings';
import { mockActivity, mockTrend } from '../data/mockAnalytics';
import { dashboardAiInsight } from '../lib/askAgent';

function greetingForHour(hour: number) {
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

export function Dashboard() {
  const navigate = useNavigate();
  const jobs = useJobs();
  const applications = useApplications();
  const { savedJobIds } = useSavedJobs();
  const { settings } = useSettings();

  const now = useMemo(() => new Date(), []);
  const greeting = greetingForHour(now.getHours());
  const dateStr = now.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });
  const firstName = settings.profileName.split(' ')[0];

  const interviews = applications.filter((a) => a.status === 'Interview').length;
  const avgMatch = Math.round(jobs.reduce((sum, j) => sum + j.matchScore, 0) / jobs.length);

  const statCards = [
    { label: 'Active Applications', value: String(applications.length), delta: '+2 this month', deltaColor: '#34c78e' },
    { label: 'Interviews Scheduled', value: String(interviews), delta: '+1 this month', deltaColor: '#34c78e' },
    { label: 'Avg Match Score', value: `${avgMatch}%`, delta: '+6 vs last month', deltaColor: '#34c78e' },
    { label: 'Saved Jobs', value: String(savedJobIds.length), delta: 'Across all searches', deltaColor: '#726d82' },
  ];

  const recommendedJobs = [...jobs].sort((a, b) => b.matchScore - a.matchScore).slice(0, 3);

  return (
    <div className="mx-auto max-w-[1180px]">
      <div className="mb-5.5">
        <div className="whitespace-nowrap text-[23px] font-extrabold tracking-tight">
          {greeting}, {firstName}
        </div>
        <div className="mt-1.25 text-[13px] text-subtle">{dateStr}</div>
      </div>

      <div
        className="mb-5.5 flex items-start gap-3.5 rounded-2xl border border-accent/25 px-5 py-4.5"
        style={{ background: 'linear-gradient(180deg, rgba(108,92,231,0.1), rgba(108,92,231,0.03))' }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" className="mt-0.5 shrink-0 text-accent">
          <path fill="currentColor" d="M12 1L14.3 9.2L22.5 11.5L14.3 13.8L12 22L9.7 13.8L1.5 11.5L9.7 9.2Z" />
        </svg>
        <div>
          <div className="mb-1.25 font-mono text-[10.5px] uppercase tracking-wide text-accent">AI Insight</div>
          <div className="text-[14.5px] leading-relaxed text-text">{dashboardAiInsight}</div>
        </div>
      </div>

      <div className="mb-6.5 grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-3.5">
        {statCards.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-[1.6fr_1fr] items-start gap-5">
        <div>
          <div className="mb-3.5 text-[15px] font-bold">Recommended for you</div>
          <div className="flex flex-col gap-2.5">
            {recommendedJobs.map((job) => (
              <div
                key={job.id}
                onClick={() => navigate(`/jobs/${job.id}`)}
                className="flex cursor-pointer items-center gap-3.5 rounded-2xl border border-border bg-surface px-4.5 py-4 transition-colors hover:border-accent/40"
              >
                <Avatar label={job.avatar} bg={job.avatarBg} />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-bold">{job.role}</div>
                  <div className="mt-0.5 text-[12.5px] text-muted">
                    {job.company} · {job.location}
                  </div>
                </div>
                <ScoreBadge score={job.matchScore} />
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="rounded-2xl border border-border bg-surface px-5 py-4.5">
            <div className="mb-3.5 text-[13px] font-bold">Match score trend</div>
            <div className="flex h-17.5 items-end gap-2">
              {mockTrend.map((bar) => (
                <div key={bar.label} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                  <div className="w-full rounded-t bg-accent/85" style={{ height: `${bar.score}%` }} />
                </div>
              ))}
            </div>
            <div className="mt-2 flex gap-2">
              {mockTrend.map((bar) => (
                <div key={bar.label} className="flex-1 text-center font-mono text-[10px] text-subtle">
                  {bar.label}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-surface px-5 py-4.5">
            <div className="mb-3.5 text-[13px] font-bold">Recent activity</div>
            <div className="flex flex-col gap-3.25">
              {mockActivity.map((ev) => (
                <div key={ev.id} className="flex items-start gap-2.5">
                  <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <div>
                    <div className="text-[12.5px] leading-snug text-[#c9c6d6]">{ev.text}</div>
                    <div className="mt-0.5 font-mono text-[11px] text-subtle">{ev.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
