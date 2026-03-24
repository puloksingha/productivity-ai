import type { ReactNode } from "react";
import { useSidebar } from "../../hooks/useSidebar";
import { cn } from "../../utils/cn";
import { Navbar } from "./Navbar";
import { Sidebar } from "./Sidebar";

type AppShellProps = {
  children: ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  const sidebar = useSidebar();

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-16 top-0 h-72 w-72 rounded-full bg-cyan-200/55 blur-3xl" />
        <div className="absolute right-0 top-24 h-96 w-96 rounded-full bg-blue-200/40 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-emerald-200/35 blur-3xl" />
        <div className="app-grid-mask absolute inset-0" />
      </div>

      <div className="relative flex min-h-screen">
        <Sidebar
          isMobileOpen={sidebar.isMobileOpen}
          isDesktopCollapsed={sidebar.isDesktopCollapsed}
          onCloseMobile={sidebar.closeMobileSidebar}
          onToggleDesktop={sidebar.toggleDesktopSidebar}
        />

        <div
          className={cn(
            "flex min-h-screen flex-1 flex-col",
            sidebar.isDesktopCollapsed ? "lg:pl-32" : "lg:pl-72",
          )}
        >
          <Navbar
            onOpenMobileSidebar={sidebar.openMobileSidebar}
            onToggleDesktopSidebar={sidebar.toggleDesktopSidebar}
          />

          <main className="flex-1 px-4 pb-6 pt-4 sm:px-6 sm:pb-8 lg:px-8">
            <div className="mx-auto w-full max-w-7xl">{children}</div>
          </main>
        </div>
      </div>
    </div>
  );
}
