import { WorkspacePage } from "../components/pages/WorkspacePage";

export function FocusModePage() {
  return (
    <WorkspacePage
      eyebrow="Deep Work"
      title="Protect attention like it is a limited system resource."
      description="This page is the focused execution environment for timed sessions, distraction control, and measurable concentration patterns."
      primaryAction="Start 45-minute sprint"
      secondaryAction="Review session history"
      metrics={[
        { label: "Sessions this week", value: "07" },
        { label: "Deep work hours", value: "09.5h" },
        { label: "Interruptions", value: "03" },
      ]}
      panels={[
        {
          title: "Session design",
          description: "Starter workflows",
          items: [
            "Single-task timer with break recovery prompts.",
            "Pre-session checklist for objective, files, and completion criteria.",
            "Post-session reflection to capture blockers and next actions.",
          ],
        },
        {
          title: "Gemini opportunities",
          description: "AI use that actually helps focus",
          items: [
            "Generate a session plan before work begins.",
            "Summarize what changed at the end of a session.",
            "Convert blockers into follow-up tasks instead of keeping them in your head.",
          ],
        },
      ]}
    />
  );
}
