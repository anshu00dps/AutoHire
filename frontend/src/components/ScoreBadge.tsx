import { scoreTone } from '../lib/scoring';

export function ScoreBadge({ score, size = 'md' }: { score: number; size?: 'sm' | 'md' | 'lg' }) {
  const tone = scoreTone(score);
  const sizeClasses = {
    sm: 'text-xs px-2.5 py-1.5 rounded-lg',
    md: 'text-[12.5px] px-2.5 py-1.5 rounded-lg',
    lg: 'text-sm px-3.5 py-2 rounded-[9px]',
  }[size];

  return (
    <div
      className={`font-mono font-bold ${sizeClasses}`}
      style={{ color: tone.color, background: tone.bg }}
    >
      {score}%
    </div>
  );
}
