import { ArrowRight, Sparkles } from "lucide-react";

type Metric = {
  label: string;
  value: string;
};

type Panel = {
  title: string;
  description: string;
  items: string[];
};

type WorkspacePageProps = {
  eyebrow: string;
  title: string;
  description: string;
  primaryAction: string;
  secondaryAction: string;
  metrics: Metric[];
  panels: Panel[];
};

export function WorkspacePage({
  eyebrow,
  title,
  description,
  primaryAction,
  secondaryAction,
  metrics,
  panels,
}: WorkspacePageProps) {
  return (
    <div className="space-y-6">
      <section className="app-card overflow-hidden p-6 sm:p-8">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-3xl">
              <p className="app-eyebrow">{eyebrow}</p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                {title}
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
                {description}
              </p>
            </div>

            <div className="inline-flex items-center gap-2 self-start rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white">
              <Sparkles className="h-4 w-4 text-cyan-300" />
              Ready for integration
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-950/20 transition hover:-translate-y-0.5"
            >
              {primaryAction}
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
            >
              {secondaryAction}
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-3xl border border-slate-200 bg-white/80 p-4"
              >
                <p className="text-sm font-medium text-slate-500">{metric.label}</p>
                <p className="mt-3 text-2xl font-semibold text-slate-950">
                  {metric.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        {panels.map((panel) => (
          <div key={panel.title} className="app-card p-6">
            <p className="app-eyebrow">{panel.title}</p>
            <p className="mt-2 text-xl font-semibold text-slate-950">
              {panel.description}
            </p>

            <div className="mt-6 space-y-3">
              {panel.items.map((item) => (
                <div
                  key={item}
                  className="rounded-3xl border border-slate-200 bg-slate-50/80 p-4 text-sm text-slate-600"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
