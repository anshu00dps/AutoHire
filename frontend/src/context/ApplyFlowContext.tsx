import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react';
import { useToast } from './ToastContext';

type ApplyFlowStep = 'preparing' | 'review' | 'submitted' | null;

interface ApplyFlowContextValue {
  jobId: string | null;
  step: ApplyFlowStep;
  startApply: (jobId: string) => void;
  cancel: () => void;
  approve: () => void;
}

const ApplyFlowContext = createContext<ApplyFlowContextValue | null>(null);

export function ApplyFlowProvider({ children }: { children: ReactNode }) {
  const [jobId, setJobId] = useState<string | null>(null);
  const [step, setStep] = useState<ApplyFlowStep>(null);
  const timerRef = useRef<number | undefined>(undefined);
  const { showToast } = useToast();

  const startApply = useCallback((id: string) => {
    setJobId(id);
    setStep('preparing');
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setStep('review'), 1300);
  }, []);

  const cancel = useCallback(() => {
    window.clearTimeout(timerRef.current);
    setStep(null);
    setJobId(null);
  }, []);

  const approve = useCallback(() => {
    setStep('submitted');
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setStep(null);
      setJobId(null);
      showToast('Application submitted — Tracker Agent updated');
    }, 1500);
  }, [showToast]);

  return (
    <ApplyFlowContext.Provider value={{ jobId, step, startApply, cancel, approve }}>
      {children}
    </ApplyFlowContext.Provider>
  );
}

export function useApplyFlow() {
  const ctx = useContext(ApplyFlowContext);
  if (!ctx) throw new Error('useApplyFlow must be used within ApplyFlowProvider');
  return ctx;
}
