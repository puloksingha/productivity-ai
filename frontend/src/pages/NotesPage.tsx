import { WorkspacePage } from "../components/pages/WorkspacePage";

export function NotesPage() {
  return (
    <WorkspacePage
      eyebrow="Knowledge Capture"
      title="Turn raw lecture notes into something reusable."
      description="This page is the note system for capturing lectures, organizing subjects, and converting material into revision-ready summaries."
      primaryAction="Create note"
      secondaryAction="Generate flashcards"
      metrics={[
        { label: "Notes this week", value: "16" },
        { label: "Subjects covered", value: "05" },
        { label: "Unprocessed notes", value: "03" },
      ]}
      panels={[
        {
          title: "Note pipeline",
          description: "Recommended structure",
          items: [
            "Raw lecture capture for speed during class.",
            "Clean summary pass within 24 hours while memory is still fresh.",
            "Flashcard or quiz extraction for long-term retention.",
          ],
        },
        {
          title: "Next integrations",
          description: "What belongs here after the backend exists",
          items: [
            "Rich text notes backed by MongoDB.",
            "Attachment uploads for slides and PDFs.",
            "Gemini note cleanup and concept extraction workflows.",
          ],
        },
      ]}
    />
  );
}
