import type { LucideIcon } from "lucide-react";
import {
  CalendarDays,
  House,
  ListTodo,
  MessageSquareText,
  NotebookPen,
  TimerReset,
} from "lucide-react";

export type NavigationItem = {
  path: string;
  label: string;
  meta: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export const navigationItems: NavigationItem[] = [
  {
    path: "/dashboard",
    label: "Dashboard",
    meta: "Overview",
    title: "Dashboard overview",
    description: "Your main workspace for deadlines, tasks, and study signals.",
    icon: House,
  },
  {
    path: "/planner",
    label: "Planner",
    meta: "Weekly roadmap",
    title: "Planner workspace",
    description: "Shape the week into study blocks, deliverables, and recovery windows.",
    icon: CalendarDays,
  },
  {
    path: "/assignments",
    label: "Assignments",
    meta: "Due this week",
    title: "Assignment tracker",
    description: "Break due work into clear next actions and keep submissions visible.",
    icon: ListTodo,
  },
  {
    path: "/focus-mode",
    label: "Focus mode",
    meta: "Deep work blocks",
    title: "Focus mode",
    description: "Protect deep work time and measure how much attention is actually available.",
    icon: TimerReset,
  },
  {
    path: "/notes",
    label: "Notes",
    meta: "Lecture capture",
    title: "Notes workspace",
    description: "Capture, refine, and convert study material into reusable knowledge.",
    icon: NotebookPen,
  },
  {
    path: "/ai-coach",
    label: "AI coach",
    meta: "Gemini workflows",
    title: "AI coach",
    description: "Turn Gemini outputs into plans, summaries, and guided study flows.",
    icon: MessageSquareText,
  },
];

export function getNavigationItem(pathname: string) {
  return (
    navigationItems.find((item) => pathname === item.path) ?? navigationItems[0]
  );
}
