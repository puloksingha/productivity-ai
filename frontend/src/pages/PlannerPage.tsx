import { WorkspacePage } from "../components/pages/WorkspacePage";

export function PlannerPage() {
  return (
    <WorkspacePage
      eyebrow="Weekly Planning"
      title="Build a week that matches your real capacity."
      description="This page is the planning surface for turning deadlines, classes, and energy windows into an actual weekly schedule."
      primaryAction="Create study block"
      secondaryAction="Import deadlines"
      metrics={[
        { label: "Planned sessions", value: "12" },
        { label: "Open hours", value: "08.5h" },
        { label: "Conflict alerts", value: "02" },
      ]}
      panels={[
        {
          title: "Suggested flow",
          description: "Recommended planning moves",
          items: [
            "Anchor your hardest coursework in the first two focus windows of the week.",
            "Reserve one buffer block for spillover work instead of packing the calendar to 100%.",
            "Convert each upcoming assignment into a dated subtask before scheduling anything else.",
          ],
        },
        {
          title: "Upcoming integrations",
          description: "What this page should connect to next",
          items: [
            "Calendar sync for classes and exam dates.",
            "Assignment ingestion from backend APIs.",
            "Gemini prompts that rebalance overloaded weeks.",
          ],
        },
      ]}
    />
  );
}
