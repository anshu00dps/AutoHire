import { statusTone } from '../lib/scoring';
import type { ApplicationStatus } from '../data/types';

export function StatusBadge({ status }: { status: ApplicationStatus }) {
  const tone = statusTone(status);
  return (
    <span
      className="rounded-md px-2.5 py-1.5 text-[11.5px] font-bold"
      style={{ color: tone.color, background: tone.bg }}
    >
      {status}
    </span>
  );
}
