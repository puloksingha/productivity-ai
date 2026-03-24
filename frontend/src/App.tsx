import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AppShell } from "./components/layout/AppShell";
import { AICoachPage } from "./pages/AICoachPage";
import { AssignmentsPage } from "./pages/AssignmentsPage";
import { DashboardPage } from "./pages/DashboardPage";
import { FocusModePage } from "./pages/FocusModePage";
import { NotesPage } from "./pages/NotesPage";
import { PlannerPage } from "./pages/PlannerPage";

function App() {
  return (
    <BrowserRouter>
      <AppShell>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/planner" element={<PlannerPage />} />
          <Route path="/assignments" element={<AssignmentsPage />} />
          <Route path="/focus-mode" element={<FocusModePage />} />
          <Route path="/notes" element={<NotesPage />} />
          <Route path="/ai-coach" element={<AICoachPage />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </AppShell>
    </BrowserRouter>
  );
}

export default App;
