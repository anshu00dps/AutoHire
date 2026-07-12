export function StatCard({
  label,
  value,
  delta,
  deltaColor,
}: {
  label: string;
  value: string;
  delta?: string;
  deltaColor?: string;
}) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-5">
      <div className="mb-2.5 text-[12.5px] text-muted">{label}</div>
      <div className="font-mono text-[26px] font-extrabold tracking-tight">{value}</div>
      {delta && (
        <div className="mt-1.5 text-xs" style={{ color: deltaColor }}>
          {delta}
        </div>
      )}
    </div>
  );
}
