import {
  ChevronsLeft,
  ChevronsRight,
  ChartSpline,
  GraduationCap,
  Sparkles,
  X,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { cn } from "../../utils/cn";
import { navigationItems } from "../../utils/navigation";

type SidebarProps = {
  isMobileOpen: boolean;
  isDesktopCollapsed: boolean;
  onCloseMobile: () => void;
  onToggleDesktop: () => void;
};

const weeklyVelocity = [
  { label: "Study blocks", value: "18 / 24", progress: "75%" },
  { label: "Task flow", value: "11 closed", progress: "64%" },
  { label: "Recovery", value: "7.8 hrs avg", progress: "82%" },
];

type SidebarPanelProps = {
  isCollapsed: boolean;
  onNavigate: () => void;
  onCloseMobile: () => void;
  onToggleDesktop: () => void;
};

function SidebarPanel({
  isCollapsed,
  onNavigate,
  onCloseMobile,
  onToggleDesktop,
}: SidebarPanelProps) {
  return (
    <div className="app-card-dark flex h-full flex-col overflow-hidden px-4 py-5 text-slate-50">
      <div className="mb-5 hidden justify-center lg:flex">
        <button
          type="button"
          onClick={onToggleDesktop}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/10 text-slate-100 transition hover:-translate-y-0.5 hover:bg-white/15"
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {isCollapsed ? (
            <ChevronsRight className="h-4 w-4" />
          ) : (
            <ChevronsLeft className="h-4 w-4" />
          )}
        </button>
      </div>

      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/10">
            <Sparkles className="h-5 w-5 text-cyan-300" />
          </div>
          <div className={cn(isCollapsed && "hidden")}>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-400">
              AI Productivity OS
            </p>
            <h1 className="mt-1 text-base font-semibold text-white">
              Student Command Center
            </h1>
          </div>
        </div>

        <button
          type="button"
          onClick={onCloseMobile}
          className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-300 transition hover:bg-white/10 lg:hidden"
          aria-label="Close sidebar"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <nav className="mt-6 space-y-2">
        {navigationItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.label}
              to={item.path}
              onClick={onNavigate}
              title={isCollapsed ? item.label : undefined}
              className={({ isActive }) =>
                cn(
                  "flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left transition",
                  isCollapsed && "justify-center px-0",
                  isActive
                    ? "bg-white text-slate-950 shadow-lg shadow-slate-950/20"
                    : "text-slate-300 hover:bg-white/8 hover:text-white",
                )
              }
            >
              <span
                className="grid h-10 w-10 place-items-center rounded-2xl bg-white/5"
              >
                <Icon className="h-4 w-4" />
              </span>
              <span className={cn("min-w-0 flex-1", isCollapsed && "hidden")}>
                <span className="block text-sm font-semibold">{item.label}</span>
                <span className="block text-xs text-slate-500">{item.meta}</span>
              </span>
            </NavLink>
          );
        })}
      </nav>

      <div
        className={cn(
          "mt-auto rounded-3xl border border-white/10 bg-white/5 p-4",
          isCollapsed && "hidden",
        )}
      >
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-cyan-400/10 text-cyan-300">
            <ChartSpline className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Weekly velocity</p>
            <p className="text-sm text-slate-400">
              Keep the system balanced, not just busy.
            </p>
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {weeklyVelocity.map((item) => (
            <div key={item.label}>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-300">{item.label}</span>
                <span className="font-medium text-white">{item.value}</span>
              </div>
              <div className="mt-2 h-2 rounded-full bg-white/10">
                <div
                  className="h-2 rounded-full bg-gradient-to-r from-cyan-300 via-blue-400 to-emerald-300"
                  style={{ width: item.progress }}
                />
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
        >
          <GraduationCap className="h-4 w-4" />
          Review semester plan
        </button>
      </div>
    </div>
  );
}

export function Sidebar({
  isMobileOpen,
  isDesktopCollapsed,
  onCloseMobile,
  onToggleDesktop,
}: SidebarProps) {
  return (
    <>
      <aside
        className={cn(
          "fixed left-4 top-4 z-30 hidden h-[calc(100vh-2rem)] lg:block",
          isDesktopCollapsed ? "w-24" : "w-64",
        )}
      >
        <SidebarPanel
          isCollapsed={isDesktopCollapsed}
          onNavigate={onCloseMobile}
          onCloseMobile={onCloseMobile}
          onToggleDesktop={onToggleDesktop}
        />
      </aside>

      <div
        className={cn(
          "fixed inset-0 z-40 bg-slate-950/55 backdrop-blur-sm transition-opacity lg:hidden",
          isMobileOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        onClick={onCloseMobile}
      />

      <aside
        className={cn(
          "fixed inset-y-4 left-4 z-50 w-64 transition-transform duration-300 ease-out lg:hidden",
          isMobileOpen ? "translate-x-0" : "-translate-x-[120%]",
        )}
      >
        <SidebarPanel
          isCollapsed={false}
          onNavigate={onCloseMobile}
          onCloseMobile={onCloseMobile}
          onToggleDesktop={onToggleDesktop}
        />
      </aside>
    </>
  );
}
