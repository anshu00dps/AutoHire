import { useResumeVersions } from '../hooks/useResumeVersions';
import { useToast } from '../context/ToastContext';
import { resumeDiffLines } from '../data/mockResumes';

export function ResumeManager() {
  const { versions, addUpload, deleteVersion, compareSelection, toggleCompare } = useResumeVersions();
  const { showToast } = useToast();

  const compareActive = compareSelection.length === 2;
  const nameOf = (id: string) => versions.find((v) => v.id === id)?.name ?? '';

  return (
    <div className="mx-auto max-w-[900px]">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-2.5">
        <div>
          <div className="whitespace-nowrap text-[23px] font-extrabold tracking-tight">Resume Manager</div>
          <div className="mt-0.75 whitespace-nowrap text-[13px] text-subtle">Select two versions to compare</div>
        </div>
        <button
          onClick={() => {
            addUpload();
            showToast('Resume uploaded successfully');
          }}
          className="flex cursor-pointer items-center gap-2 rounded-[9px] border-none bg-accent px-4 py-2.5 text-[13px] font-bold text-white transition-colors hover:bg-accent-hover"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 19V5M6 10l6-6 6 6" />
          </svg>
          Upload Resume
        </button>
      </div>

      <div className="mb-5 flex flex-col gap-2.5">
        {versions.map((r) => {
          const checked = compareSelection.includes(r.id);
          const isTailored = r.tag === 'Tailored';
          return (
            <div
              key={r.id}
              className={`flex items-center gap-3 rounded-2xl border bg-surface px-4.5 py-3.5 ${
                checked ? 'border-accent/40' : 'border-border'
              }`}
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => toggleCompare(r.id)}
                className="h-4 w-4 shrink-0 cursor-pointer accent-accent"
              />
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a5a1b3" strokeWidth="2" strokeLinejoin="round" className="shrink-0">
                <path d="M6 2.5h8l5 5v14H6z" />
                <path d="M14 2.5v5h5" />
              </svg>
              <div className="min-w-0 flex-1">
                <div className="truncate text-[13.5px] font-semibold">{r.name}</div>
                <div className="mt-0.5 text-[11.5px] text-subtle">
                  {r.createdAt} · {r.size}
                </div>
              </div>
              <div
                className="shrink-0 rounded-md px-2.5 py-1.25 text-[11px] font-bold"
                style={
                  isTailored
                    ? { color: '#6C5CE7', background: 'rgba(108,92,231,0.14)' }
                    : { color: '#a5a1b3', background: '#262430' }
                }
              >
                {r.tag}
              </div>
              <button
                onClick={() => showToast('Preview not available in this prototype')}
                className="shrink-0 cursor-pointer border-none bg-transparent p-1.5 text-subtle transition-colors hover:text-text"
                aria-label="Preview"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </button>
              <button
                onClick={() => {
                  deleteVersion(r.id);
                  showToast('Resume removed');
                }}
                className="shrink-0 cursor-pointer border-none bg-transparent p-1.5 text-subtle transition-colors hover:text-danger"
                aria-label="Delete"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14" />
                </svg>
              </button>
            </div>
          );
        })}
      </div>

      {compareActive && (
        <div className="rounded-2xl border border-accent/30 bg-surface px-5.5 py-5">
          <div className="mb-1 text-[13px] font-bold">Comparing versions</div>
          <div className="mb-4 text-[12.5px] text-muted">
            {nameOf(compareSelection[0])} <span className="text-faint">vs</span> {nameOf(compareSelection[1])}
          </div>
          <div className="flex flex-col gap-2.25">
            {resumeDiffLines.map((d) => (
              <div key={d} className="flex gap-2.5 text-[13px] leading-snug text-[#c9c6d6]">
                <span className="shrink-0 text-accent">—</span>
                {d}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
