import { useNavigate } from 'react-router-dom';
import { useRef, useState } from 'react';
import type { AskAnswer } from '../data/types';
import { answerAskQuery, askSuggestionChips } from '../lib/askAgent';

export function AskBar() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [thinking, setThinking] = useState(false);
  const [answer, setAnswer] = useState<AskAnswer | null>(null);
  const timerRef = useRef<number | undefined>(undefined);

  const runAsk = (q: string) => {
    if (!q.trim()) return;
    setThinking(true);
    setAnswer(null);
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setThinking(false);
      setAnswer(answerAskQuery(q));
    }, 1000);
  };

  const dismiss = () => {
    setAnswer(null);
    setQuery('');
  };

  return (
    <div className="shrink-0 border-b border-white/6 px-10 pb-3.5 pt-4.5">
      <div className="mx-auto max-w-[820px]">
        <div className="flex items-center gap-2.5 rounded-[14px] border border-accent/35 bg-surface px-4 py-2.75 shadow-[0_0_0_3px_rgba(108,92,231,0.06)]">
          <svg width="17" height="17" viewBox="0 0 24 24" className="shrink-0 text-accent">
            <path fill="currentColor" d="M12 1L14.3 9.2L22.5 11.5L14.3 13.8L12 22L9.7 13.8L1.5 11.5L9.7 9.2Z" />
          </svg>
          <input
            type="text"
            placeholder="Ask JobFlow AI about your job search, a role, or a resume tweak..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') runAsk(query);
            }}
            className="flex-1 border-none bg-transparent text-sm text-text outline-none placeholder:text-subtle"
          />
          <button
            onClick={() => runAsk(query)}
            className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg border-none bg-accent transition-colors hover:bg-accent-hover"
            aria-label="Ask"
          >
            <svg width="14" height="14" viewBox="0 0 24 24">
              <path fill="#fff" d="M3 12L21 3L14 21L11 13Z" />
            </svg>
          </button>
        </div>

        {!thinking && !answer && (
          <div className="mt-2.5 flex flex-wrap gap-2">
            {askSuggestionChips.map((chip) => (
              <button
                key={chip}
                onClick={() => {
                  setQuery(chip);
                  runAsk(chip);
                }}
                className="cursor-pointer rounded-full border border-white/8 bg-surface px-3.25 py-1.5 text-xs text-muted transition-colors hover:border-accent/50 hover:text-text"
              >
                {chip}
              </button>
            ))}
          </div>
        )}

        {thinking && (
          <div className="mt-3 flex items-center gap-2.5 rounded-xl border border-white/8 bg-surface px-4 py-3.5">
            <div className="h-3.5 w-3.5 animate-spin-slow rounded-full border-2 border-accent/25 border-t-accent" />
            <div className="font-mono text-[12.5px] text-muted">Planner Agent is reasoning over your profile and job data...</div>
          </div>
        )}

        {answer && (
          <div className="relative mt-3 rounded-xl border border-white/8 bg-surface px-4.5 py-4">
            <button
              onClick={dismiss}
              className="absolute right-3 top-3 flex h-5.5 w-5.5 cursor-pointer items-center justify-center rounded-md border-none bg-transparent text-subtle transition-colors hover:bg-surface-2 hover:text-text"
              aria-label="Dismiss"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round">
                <line x1="5" y1="5" x2="19" y2="19" />
                <line x1="19" y1="5" x2="5" y2="19" />
              </svg>
            </button>
            <div className="mb-2.5 font-mono text-[10.5px] uppercase tracking-wide text-accent">Reasoning</div>
            <div className="mb-3.5 flex flex-col gap-1.25">
              {answer.steps.map((step) => (
                <div key={step.n} className="flex gap-2 font-mono text-xs text-subtle">
                  <span className="text-faint">{step.n}</span>
                  {step.text}
                </div>
              ))}
            </div>
            <div className="mb-3.5 text-sm leading-relaxed text-text">{answer.text}</div>
            <div className="flex flex-wrap gap-2">
              {answer.sources.map((src) => (
                <button
                  key={src.label}
                  onClick={() => (src.jobId ? navigate(`/jobs/${src.jobId}`) : navigate('/analytics'))}
                  className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/8 bg-surface-2 px-2.75 py-1.5 text-xs text-[#c9c6d6] transition-colors hover:border-accent"
                >
                  <div className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {src.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
