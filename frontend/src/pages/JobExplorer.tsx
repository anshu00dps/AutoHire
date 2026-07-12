import { useMemo, useState } from 'react';
import { useJobs } from '../hooks/useJobs';
import { JobCard } from '../components/JobCard';

type SortKey = 'match' | 'newest' | 'salary';

const sortOptions: { key: SortKey; label: string }[] = [
  { key: 'match', label: 'Best match' },
  { key: 'newest', label: 'Newest' },
  { key: 'salary', label: 'Salary' },
];

export function JobExplorer() {
  const jobs = useJobs();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState<SortKey>('match');

  const categories = useMemo(() => ['All', ...Array.from(new Set(jobs.map((j) => j.category)))], [jobs]);

  const filteredJobs = useMemo(() => {
    const q = query.trim().toLowerCase();
    let result = jobs.filter((job) => {
      if (category !== 'All' && job.category !== category) return false;
      if (!q) return true;
      return (
        job.role.toLowerCase().includes(q) ||
        job.company.toLowerCase().includes(q) ||
        job.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    });
    result = [...result].sort((a, b) => {
      if (sort === 'match') return b.matchScore - a.matchScore;
      if (sort === 'newest') return a.postedRank - b.postedRank;
      return b.salaryMax - a.salaryMax;
    });
    return result;
  }, [jobs, query, category, sort]);

  return (
    <div className="mx-auto max-w-[1180px]">
      <div className="mb-5">
        <div className="whitespace-nowrap text-[23px] font-extrabold tracking-tight">Job Explorer</div>
        <div className="mt-0.75 text-[13px] text-subtle">{filteredJobs.length} roles matched from your connected portals</div>
      </div>

      <div className="mb-3.5 flex items-center gap-2.5 rounded-xl border border-white/8 bg-surface px-3.75 py-2.5">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#726d82" strokeWidth="2.2" strokeLinecap="round">
          <circle cx="10.5" cy="10.5" r="6.5" />
          <line x1="20" y1="20" x2="15.5" y2="15.5" />
        </svg>
        <input
          type="text"
          placeholder="Search by role, company, or skill..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 border-none bg-transparent text-sm text-text outline-none placeholder:text-subtle"
        />
      </div>

      <div className="mb-5.5 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`cursor-pointer rounded-full px-3.25 py-1.5 text-xs font-medium transition-colors ${
                cat === category
                  ? 'bg-accent text-white'
                  : 'border border-white/8 bg-surface text-muted hover:border-accent/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="flex shrink-0 gap-1.5">
          {sortOptions.map((opt) => (
            <button
              key={opt.key}
              onClick={() => setSort(opt.key)}
              className={`cursor-pointer rounded-full px-3.25 py-1.5 text-xs font-medium transition-colors ${
                opt.key === sort
                  ? 'bg-surface-2 text-text'
                  : 'border border-white/8 bg-surface text-muted hover:border-accent/40'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(340px,1fr))] gap-3.5">
        {filteredJobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
    </div>
  );
}
