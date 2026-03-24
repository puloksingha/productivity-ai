import type { LucideIcon } from "lucide-react";
import { ArrowUpRight } from "lucide-react";

type StatTone = "blue" | "emerald" | "amber" | "violet";

type StatCardProps = {
  title: string;
  value: string;
  change: string;
  description: string;
  icon: LucideIcon;
  tone: StatTone;
};

const toneStyles: Record<
  StatTone,
  { icon: string; badge: string; glow: string }
> = {
  blue: {
    icon: "bg-blue-50 text-blue-700",
    badge: "bg-blue-50 text-blue-700",
    glow: "from-blue-100/70",
  },
  emerald: {
    icon: "bg-emerald-50 text-emerald-700",
    badge: "bg-emerald-50 text-emerald-700",
    glow: "from-emerald-100/70",
  },
  amber: {
    icon: "bg-amber-50 text-amber-700",
    badge: "bg-amber-50 text-amber-700",
    glow: "from-amber-100/70",
  },
  violet: {
    icon: "bg-violet-50 text-violet-700",
    badge: "bg-violet-50 text-violet-700",
    glow: "from-violet-100/70",
  },
};

export function StatCard({
  title,
  value,
  change,
  description,
  icon: Icon,
  tone,
}: StatCardProps) {
  const styles = toneStyles[tone];

  return (
    <div className="app-card relative overflow-hidden p-5">
      <div
        className={`absolute inset-x-0 top-0 h-20 bg-gradient-to-b ${styles.glow} to-transparent`}
      />
      <div className="relative">
        <div className="flex items-start justify-between gap-3">
          <span
            className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${styles.icon}`}
          >
            <Icon className="h-5 w-5" />
          </span>
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${styles.badge}`}
          >
            <ArrowUpRight className="h-3.5 w-3.5" />
            {change}
          </span>
        </div>
        <p className="mt-5 text-sm font-medium text-slate-500">{title}</p>
        <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">
          {value}
        </p>
        <p className="mt-2 text-sm text-slate-500">{description}</p>
      </div>
    </div>
  );
}
