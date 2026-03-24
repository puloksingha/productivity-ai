import { Bell, PanelLeft, Search, Sidebar as SidebarIcon, Sparkles } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { getNavigationItem } from "../../utils/navigation";

type NavbarProps = {
  onOpenMobileSidebar: () => void;
  onToggleDesktopSidebar: () => void;
};

export function Navbar({
  onOpenMobileSidebar,
  onToggleDesktopSidebar,
}: NavbarProps) {
  const location = useLocation();
  const currentPage = getNavigationItem(location.pathname);
  const today = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(new Date());

  return (
    <header className="sticky top-0 z-20 px-4 pt-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="app-card flex items-center gap-3 px-4 py-4 sm:px-6">
          <button
            type="button"
            onClick={onOpenMobileSidebar}
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 lg:hidden"
            aria-label="Open sidebar"
          >
            <PanelLeft className="h-4 w-4" />
          </button>

          <div className="min-w-0 flex-1">
            <p className="app-eyebrow">Productivity Cockpit</p>
            <div className="mt-1 flex flex-wrap items-center gap-3">
              <h2 className="truncate text-lg font-semibold text-slate-950">
                {currentPage.title}
              </h2>
              <span className="hidden rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700 sm:inline-flex">
                {today}
              </span>
            </div>
          </div>

          <label className="hidden min-w-[280px] items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50/90 px-4 py-3 lg:flex">
            <Search className="h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder={`Search ${currentPage.label.toLowerCase()}`}
              className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
            />
          </label>

          <button
            type="button"
            onClick={onToggleDesktopSidebar}
            className="hidden rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 lg:inline-flex"
          >
            <SidebarIcon className="mr-2 h-4 w-4" />
            Workspace
          </button>

          <Link
            to="/ai-coach"
            className="inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-950/20 transition hover:-translate-y-0.5"
          >
            <Sparkles className="h-4 w-4 text-cyan-300" />
            Ask Gemini
          </Link>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
            aria-label="Open notifications"
          >
            <Bell className="h-4 w-4" />
          </button>

          <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-sm font-semibold text-white">
            AO
          </div>
        </div>
      </div>
    </header>
  );
}
