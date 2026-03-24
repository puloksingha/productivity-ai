import {
  BookOpenText,
  BrainCircuit,
  CalendarClock,
  CheckCircle2,
  CircleDashed,
  Clock3,
  Flame,
  GraduationCap,
  ListChecks,
  Sparkles,
  TimerReset,
  TrendingUp,
} from "lucide-react";
import { StatCard } from "../components/dashboard/StatCard";

const stats = [
  {
    title: "Tasks completed",
    value: "18 / 24",
    change: "+12%",
    description: "Momentum is stronger than last week.",
    icon: CheckCircle2,
    tone: "emerald" as const,
  },
  {
    title: "Deep work hours",
    value: "09.5h",
    change: "+2.1h",
    description: "Protected focus time across 4 sessions.",
    icon: TimerReset,
    tone: "blue" as const,
  },
  {
    title: "Upcoming deadlines",
    value: "06",
    change: "This week",
    description: "Three are high-priority submissions.",
    icon: CalendarClock,
    tone: "amber" as const,
  },
  {
    title: "AI guidance used",
    value: "14",
    change: "+5",
    description: "Gemini nudges converted into action items.",
    icon: Sparkles,
    tone: "violet" as const,
  },
];

const agenda = [
  {
    time: "08:30",
    title: "Linear Algebra revision",
    detail: "Chapter 4 vectors and solved examples",
    tag: "Focus block",
  },
  {
    time: "11:00",
    title: "AI Systems lab",
    detail: "Group sync and sprint check-in",
    tag: "Class",
  },
  {
    time: "15:00",
    title: "Gemini assisted note cleanup",
    detail: "Summarize lecture notes into flashcards",
    tag: "AI workflow",
  },
  {
    time: "19:30",
    title: "Operating Systems assignment",
    detail: "Finish scheduler comparison draft",
    tag: "Deadline prep",
  },
];

const priorities = [
  {
    title: "Operating Systems report",
    meta: "Due in 36 hours",
    status: "High priority",
  },
  {
    title: "Midterm revision deck",
    meta: "42 flashcards still pending",
    status: "Needs momentum",
  },
  {
    title: "Internship applications",
    meta: "2 companies left this week",
    status: "Steady progress",
  },
];

const courseHealth = [
  { name: "Algorithms", progress: "84%", note: "Concept retention is strong" },
  { name: "Database Systems", progress: "71%", note: "Need one more mock quiz" },
  { name: "Operating Systems", progress: "63%", note: "Project is the main risk" },
];

const aiBrief = [
  "Bundle low-energy admin tasks into one 25-minute sweep before lunch.",
  "Your highest-friction item is the Operating Systems report, so start there first.",
  "You have enough capacity for one more focus block if you protect the evening window.",
];

const deadlines = [
  { course: "Operating Systems", date: "Tomorrow", title: "Scheduler report" },
  { course: "Database Systems", date: "Wednesday", title: "Normalization quiz" },
  { course: "Career Prep", date: "Friday", title: "Resume refresh" },
];

const focusSignals = [
  { label: "Consistency", value: "76%" },
  { label: "Recovery", value: "82%" },
  { label: "Context switching", value: "41%" },
];

export function DashboardPage() {
  return (
    <div className="space-y-6">
      <section className="grid gap-6 xl:grid-cols-[minmax(0,1.7fr)_minmax(320px,1fr)]">
        <div className="app-card relative overflow-hidden p-6 sm:p-8">
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-r from-cyan-200/25 via-white to-emerald-200/25" />

          <div className="relative flex flex-col gap-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-3xl">
                <p className="app-eyebrow">Student Operating System</p>
                <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                  Turn deadlines into a plan you can actually execute.
                </h1>
                <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
                  This starter dashboard is designed like a modern SaaS workspace:
                  one command center for tasks, study sessions, deadlines, and
                  Gemini-powered guidance.
                </p>
              </div>

              <div className="inline-flex items-center gap-2 self-start rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white">
                <BrainCircuit className="h-4 w-4 text-cyan-300" />
                Gemini coach online
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-950/20 transition hover:-translate-y-0.5"
              >
                <BrainCircuit className="h-4 w-4" />
                Start AI focus session
              </button>
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
              >
                <GraduationCap className="h-4 w-4" />
                Build study plan
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-slate-200 bg-white/80 p-4">
                <p className="text-sm font-medium text-slate-500">Next class</p>
                <p className="mt-3 text-xl font-semibold text-slate-950">
                  AI Systems Lab
                </p>
                <p className="mt-1 text-sm text-slate-500">Starts in 1h 42m</p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-white/80 p-4">
                <p className="text-sm font-medium text-slate-500">Focus streak</p>
                <p className="mt-3 text-xl font-semibold text-slate-950">6 days</p>
                <p className="mt-1 text-sm text-slate-500">
                  Your most stable rhythm this month
                </p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-white/80 p-4">
                <p className="text-sm font-medium text-slate-500">Closest deadline</p>
                <p className="mt-3 text-xl font-semibold text-slate-950">
                  OS Scheduler Report
                </p>
                <p className="mt-1 text-sm text-slate-500">Tomorrow at 11:59 PM</p>
              </div>
            </div>
          </div>
        </div>

        <div className="app-card-dark p-6 text-white">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">
            AI Brief
          </p>
          <h2 className="mt-3 text-2xl font-semibold">
            What deserves attention today
          </h2>

          <div className="mt-6 space-y-4">
            {aiBrief.map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-white/10 bg-white/5 p-4"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
                    <Sparkles className="h-4 w-4" />
                  </span>
                  <p className="text-sm leading-6 text-slate-200">{item}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-4">
            <p className="text-sm font-semibold text-white">Suggested next action</p>
            <p className="mt-2 text-sm text-slate-300">
              Start a 45-minute focus sprint for the report draft before opening
              any communication apps.
            </p>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </section>

      <section className="grid gap-6 2xl:grid-cols-[minmax(0,1.45fr)_minmax(320px,0.95fr)]">
        <div className="space-y-6">
          <div className="app-card p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="app-eyebrow">Today</p>
                <h3 className="mt-2 text-xl font-semibold text-slate-950">
                  Execution board
                </h3>
              </div>

              <button
                type="button"
                className="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
              >
                View all sessions
              </button>
            </div>

            <div className="mt-6 space-y-4">
              {agenda.map((item) => (
                <div
                  key={`${item.time}-${item.title}`}
                  className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-slate-50/80 p-4 sm:flex-row sm:items-center"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-sm font-semibold text-slate-950 shadow-sm">
                    {item.time}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <p className="text-base font-semibold text-slate-950">
                        {item.title}
                      </p>
                      <span className="app-badge">{item.tag}</span>
                    </div>
                    <p className="mt-2 text-sm text-slate-500">{item.detail}</p>
                  </div>
                  <button
                    type="button"
                    className="self-start rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 sm:self-center"
                  >
                    Open
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="app-card p-6">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-50 text-amber-700">
                  <ListChecks className="h-5 w-5" />
                </span>
                <div>
                  <p className="app-eyebrow">Priority Queue</p>
                  <h3 className="mt-1 text-lg font-semibold text-slate-950">
                    What needs momentum
                  </h3>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {priorities.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-3xl border border-slate-200 bg-slate-50/80 p-4"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm font-semibold text-slate-950">
                        {item.title}
                      </p>
                      <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">
                        {item.status}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-slate-500">{item.meta}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="app-card p-6">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                  <BookOpenText className="h-5 w-5" />
                </span>
                <div>
                  <p className="app-eyebrow">Course Health</p>
                  <h3 className="mt-1 text-lg font-semibold text-slate-950">
                    Learning signals
                  </h3>
                </div>
              </div>

              <div className="mt-6 space-y-5">
                {courseHealth.map((course) => (
                  <div key={course.name}>
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-slate-950">
                          {course.name}
                        </p>
                        <p className="text-sm text-slate-500">{course.note}</p>
                      </div>
                      <span className="text-sm font-semibold text-slate-700">
                        {course.progress}
                      </span>
                    </div>
                    <div className="mt-3 h-2 rounded-full bg-slate-100">
                      <div
                        className="h-2 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-emerald-400"
                        style={{ width: course.progress }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="app-card p-6">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                <TrendingUp className="h-5 w-5" />
              </span>
              <div>
                <p className="app-eyebrow">Focus Health</p>
                <h3 className="mt-1 text-lg font-semibold text-slate-950">
                  Deep work balance
                </h3>
              </div>
            </div>

            <div className="mt-6 rounded-3xl border border-slate-200 bg-slate-50/80 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">Current streak</p>
                  <p className="mt-2 text-3xl font-semibold text-slate-950">
                    06 days
                  </p>
                </div>
                <div className="grid h-20 w-20 place-items-center rounded-full border-8 border-emerald-100 text-sm font-semibold text-emerald-700">
                  76%
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              {focusSignals.map((signal) => (
                <div key={signal.label}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">{signal.label}</span>
                    <span className="font-semibold text-slate-950">
                      {signal.value}
                    </span>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-slate-100">
                    <div
                      className="h-2 rounded-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500"
                      style={{ width: signal.value }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="app-card p-6">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-50 text-violet-700">
                <Clock3 className="h-5 w-5" />
              </span>
              <div>
                <p className="app-eyebrow">Upcoming Deadlines</p>
                <h3 className="mt-1 text-lg font-semibold text-slate-950">
                  Keep the runway clear
                </h3>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              {deadlines.map((item) => (
                <div
                  key={item.title}
                  className="rounded-3xl border border-slate-200 bg-slate-50/80 p-4"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-slate-950">
                        {item.title}
                      </p>
                      <p className="mt-1 text-sm text-slate-500">{item.course}</p>
                    </div>
                    <span className="rounded-full bg-violet-50 px-2.5 py-1 text-xs font-semibold text-violet-700">
                      {item.date}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="app-card p-6">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-50 text-rose-700">
                <Flame className="h-5 w-5" />
              </span>
              <div>
                <p className="app-eyebrow">Execution Signal</p>
                <h3 className="mt-1 text-lg font-semibold text-slate-950">
                  Today at a glance
                </h3>
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-slate-200 bg-slate-50/80 p-4">
                <CircleDashed className="h-5 w-5 text-slate-500" />
                <p className="mt-4 text-sm font-medium text-slate-500">Open loops</p>
                <p className="mt-1 text-2xl font-semibold text-slate-950">09</p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-slate-50/80 p-4">
                <Clock3 className="h-5 w-5 text-slate-500" />
                <p className="mt-4 text-sm font-medium text-slate-500">Planned hours</p>
                <p className="mt-1 text-2xl font-semibold text-slate-950">6.5h</p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-slate-50/80 p-4">
                <BrainCircuit className="h-5 w-5 text-slate-500" />
                <p className="mt-4 text-sm font-medium text-slate-500">AI nudges</p>
                <p className="mt-1 text-2xl font-semibold text-slate-950">04</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
