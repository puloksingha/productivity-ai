import { WorkspacePage } from "../components/pages/WorkspacePage";

export function AICoachPage() {
  return (
    <WorkspacePage
      eyebrow="Gemini Workflows"
      title="Use AI as an execution layer, not just a chatbot."
      description="This page is the operator view for prompts, summaries, planning assistance, and guided study workflows driven by Gemini."
      primaryAction="Open AI workspace"
      secondaryAction="Review prompt history"
      metrics={[
        { label: "Prompts today", value: "14" },
        { label: "Saved workflows", value: "06" },
        { label: "Actionable outputs", value: "11" },
      ]}
      panels={[
        {
          title: "High-value AI actions",
          description: "Workflows worth building first",
          items: [
            "Generate a realistic weekly study plan from deadlines and classes.",
            "Summarize lecture notes into revision bullets and flashcards.",
            "Break a large assignment into milestones with estimated effort.",
          ],
        },
        {
          title: "Guardrails",
          description: "Production concerns to enforce",
          items: [
            "Store prompt templates on the backend, not in the client.",
            "Validate and log AI actions that create tasks or modify plans.",
            "Keep user data and Gemini integration isolated behind API routes.",
          ],
        },
      ]}
    />
  );
}
