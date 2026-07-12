import { useApplyFlow } from '../context/ApplyFlowContext';
import { useJob } from '../hooks/useJobs';

export function ApplyFlowModal() {
  const { jobId, step, cancel, approve } = useApplyFlow();
  const job = useJob(jobId ?? undefined);

  if (!step || !job) return null;

  const jobLabel = `${job.role} at ${job.company}`;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-[2px]">
      <div className="w-[440px] rounded-2xl border border-border-strong bg-surface p-6.5 shadow-2xl">
        {step === 'preparing' && (
          <div className="flex flex-col items-center px-0 pb-1.5 pt-5 text-center">
            <div className="mb-4.5 h-9.5 w-9.5 animate-spin-slow rounded-full border-[3px] border-accent/20 border-t-accent" />
            <div className="mb-1.5 text-[15px] font-semibold">Browser Agent is preparing your application</div>
            <div className="text-[13px] leading-relaxed text-muted">
              Filling form fields for {jobLabel} and attaching your tailored documents...
            </div>
          </div>
        )}

        {step === 'review' && (
          <div>
            <div className="mb-1 text-[15px] font-bold">Review before submitting</div>
            <div className="mb-4.5 text-[13px] text-muted">
              {jobLabel} — human approval required before this application is sent.
            </div>
            <div className="mb-5 flex flex-col gap-2.5">
              {['Tailored resume attached', 'Cover letter attached', '3 screening answers generated'].map((line) => (
                <div key={line} className="flex items-center gap-2.5 text-[13.5px]">
                  <div className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-md bg-success/16">
                    <svg width="10" height="10" viewBox="0 0 24 24" stroke="#34c78e" strokeWidth="3" fill="none" strokeLinecap="round">
                      <polyline points="4,13 9,18 20,5" />
                    </svg>
                  </div>
                  {line}
                </div>
              ))}
            </div>
            <div className="flex gap-2.5">
              <button
                onClick={cancel}
                className="flex-1 cursor-pointer rounded-[10px] border border-border-strong bg-transparent py-2.5 text-[13.5px] font-semibold text-[#c9c6d6] transition-colors hover:bg-surface-2"
              >
                Cancel
              </button>
              <button
                onClick={approve}
                className="flex-1 cursor-pointer rounded-[10px] border-none bg-accent py-2.5 text-[13.5px] font-bold text-white transition-colors hover:bg-accent-hover"
              >
                Approve &amp; Submit
              </button>
            </div>
          </div>
        )}

        {step === 'submitted' && (
          <div className="flex flex-col items-center px-0 pb-1.5 pt-5 text-center">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-success/16">
              <svg width="22" height="22" viewBox="0 0 24 24" stroke="#34c78e" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="4,13 9,18 20,5" />
              </svg>
            </div>
            <div className="mb-1.5 text-[15px] font-bold">Application submitted</div>
            <div className="text-[13px] text-muted">Tracker Agent logged this application for {jobLabel}.</div>
          </div>
        )}
      </div>
    </div>
  );
}
