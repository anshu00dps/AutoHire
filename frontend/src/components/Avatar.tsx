export function Avatar({
  label,
  bg,
  size = 40,
}: {
  label: string;
  bg: string;
  size?: number;
}) {
  return (
    <div
      className="flex shrink-0 items-center justify-center rounded-[10px] font-bold text-white"
      style={{ width: size, height: size, background: bg, fontSize: size * 0.32 }}
    >
      {label}
    </div>
  );
}
