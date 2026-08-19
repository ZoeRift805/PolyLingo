import { cn } from "@/utils";

interface Props {
  icon?: React.ReactNode;
  label: string;
  value: React.ReactNode;
  delta?: string;
  tone?: "default" | "orange" | "fuchsia" | "indigo";
  className?: string;
}

export default function StatCard({ icon, label, value, delta, tone = "default", className }: Props) {
  const toneClass = {
    default: "from-white/10 to-white/5",
    orange: "from-orange-500/20 to-orange-500/5 text-orange-200",
    fuchsia: "from-fuchsia-500/20 to-fuchsia-500/5 text-fuchsia-200",
    indigo: "from-indigo-500/20 to-indigo-500/5 text-indigo-200",
  }[tone];

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br p-5 glass",
        toneClass,
        className,
      )}
    >
      <div className="flex items-start justify-between">
        <div className="text-xs uppercase tracking-widest text-white/60">{label}</div>
        {icon && <div className="text-white/70">{icon}</div>}
      </div>
      <div className="mt-4 font-display text-3xl text-white">{value}</div>
      {delta && <div className="mt-2 text-xs text-white/60">{delta}</div>}
      <div className="pointer-events-none absolute -right-6 -bottom-6 w-24 h-24 rounded-full bg-gradient-to-br from-white/10 to-transparent blur-2xl" />
    </div>
  );
}
