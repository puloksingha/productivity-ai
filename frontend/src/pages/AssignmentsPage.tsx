import { WorkspacePage } from "../components/pages/WorkspacePage";

export function AssignmentsPage() {
  return (
    <WorkspacePage
      eyebrow="Assignment Tracking"
      title="Keep deliverables visible before they become urgent."
      description="This page is the task execution layer for essays, labs, reports, and revision checkpoints that need a clear next action."
      primaryAction="Add assignment"
      secondaryAction="View due this week"
      metrics={[
        { label: "Active assignments", value: "09" },
        { label: "Due in 7 days", value: "04" },
        { label: "Blocked items", value: "01" },
      ]}
      panels={[
        {
          title: "Priority queue",
          description: "Work that should move first",
          items: [
            "Operating Systems scheduler report needs draft completion.",
            "Database Systems quiz prep needs one mock test.",
            "Internship application packet still needs tailored bullets.",
          ],
        },
        {
          title: "Automation targets",
          description: "Useful next backend links",
          items: [
            "Deadline reminders and escalation rules.",
            "Per-assignment progress logs and status history.",
            "Gemini summaries that extract requirements from uploaded briefs.",
          ],
        },
      ]}
    />
  );
}
