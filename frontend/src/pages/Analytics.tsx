import { useMemo } from 'react';
import { StatCard } from '../components/StatCard';
import { Avatar } from '../components/Avatar';
import { useApplications } from '../hooks/useApplications';
import { mockCompanyInsights, mockFunnel, mockSkillsGap, mockTrend } from '../data/mockAnalytics';

export function Analytics() {
  const applications = useApplications();

  const kpiCards = useMemo(() => {
    const total = applications.length;
    const interviews = applications.filter((a) => a.status === 'Interview').length;
    const offers = applications.filter((a) => a.status === 'Offer').length;
    const interviewRate = total ? Math.round((interviews / total) * 100) : 0;
    const offerRate = total ? Math.round((offers / total) * 100) : 0;
    return [
      { label: 'Total Applications', value: String(total), delta: '+6 this month', deltaColor: '#34c78e' },
      { label: 'Interview Rate', value: `${interviewRate}%`, delta: '+8pts vs last month', deltaColor: '#34c78e' },
      { label: 'Offer Rate', value: `${offerRate}%`, delta: 'Steady', deltaColor: '#726d82' },
      { label: 'Avg Match Score', value: `${mockTrend[mockTrend.length - 1].score}%`, delta: '+19pts since Feb', deltaColor: '#34c78e' },
    ];
  }, [applications]);

  const maxFunnel = Math.max(...mockFunnel.map((f) => f.count));
  const maxSkillsGap = Math.max(...mockSkillsGap.map((s) => s.count));

  return (
    <div className="mx-auto max-w-[1180px]">
      <div className="mb-5.5">
        <div className="whitespace-nowrap text-[23px] font-extrabold tracking-tight">Analytics</div>
        <div className="mt-0.75 text-[13px] text-subtle">Job search performance since February</div>
      </div>

      <div className="mb-5.5 grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-3.5">
        {kpiCards.map((k) => (
          <StatCard key={k.label} {...k} />
        ))}
      </div>

      <div className="mb-5 grid grid-cols-[1.3fr_1fr] items-start gap-5">
        <div className="rounded-2xl border border-border bg-surface px-5.5 py-5">
          <div className="mb-4.5 text-[13px] font-bold">Match score trend</div>
          <div className="flex h-30 items-end gap-3">
            {mockTrend.map((bar) => (
              <div key={bar.label} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                <div className="font-mono text-[11px] text-muted">{bar.score}</div>
                <div className="w-full rounded-t bg-accent/85" style={{ height: `${bar.score}%` }} />
              </div>
            ))}
          </div>
          <div className="mt-2 flex gap-3">
            {mockTrend.map((bar) => (
              <div key={bar.label} className="flex-1 text-center font-mono text-[10.5px] text-subtle">
                {bar.label}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-surface px-5.5 py-5">
          <div className="mb-4.5 text-[13px] font-bold">Application funnel</div>
          <div className="flex flex-col gap-3.5">
            {mockFunnel.map((f) => (
              <div key={f.stage}>
                <div className="mb-1.25 flex justify-between text-xs text-muted">
                  <span>{f.stage}</span>
                  <span className="font-mono">{f.count}</span>
                </div>
                <div className="h-2.25 overflow-hidden rounded-md bg-surface-2">
                  <div className="h-full rounded-md bg-accent" style={{ width: `${(f.count / maxFunnel) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-[1.3fr_1fr] items-start gap-5">
        <div className="rounded-2xl border border-border bg-surface px-5.5 py-5">
          <div className="mb-4.5 text-[13px] font-bold">Skills gap across saved &amp; applied roles</div>
          <div className="flex flex-col gap-3.5">
            {mockSkillsGap.map((sg) => (
              <div key={sg.skill}>
                <div className="mb-1.25 flex justify-between text-xs text-muted">
                  <span>{sg.skill}</span>
                  <span className="font-mono">{sg.count} roles</span>
                </div>
                <div className="h-2.25 overflow-hidden rounded-md bg-surface-2">
                  <div className="h-full rounded-md bg-warning" style={{ width: `${(sg.count / maxSkillsGap) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-surface px-5.5 py-5">
          <div className="mb-4 text-[13px] font-bold">Company insights</div>
          <div className="flex flex-col gap-3">
            {mockCompanyInsights.map((ci) => (
              <div key={ci.company} className="flex items-center gap-2.75">
                <Avatar label={ci.avatar} bg={ci.avatarBg} size={26} />
                <div className="flex-1 truncate text-[12.5px] text-[#c9c6d6]">{ci.company}</div>
                <div className="shrink-0 text-[11.5px] text-subtle">{ci.note}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
