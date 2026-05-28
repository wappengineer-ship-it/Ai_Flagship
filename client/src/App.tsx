import { useEffect, useMemo, useState } from "react";
import { AiRecommendationsPanel } from "./components/AiRecommendationsPanel";
import { ClientHealthPanel } from "./components/ClientHealthPanel";
import { DashboardHeader } from "./components/DashboardHeader";
import { MetricsGrid } from "./components/MetricsGrid";
import { Sidebar } from "./components/Sidebar";
import { WorkflowIntelligencePanel } from "./components/WorkflowIntelligencePanel";
import { getDashboardData, type DashboardData } from "./lib/api";

export function App() {
  const [dashboard, setDashboard] = useState<DashboardData | null>(null);

  useEffect(() => {
    void getDashboardData().then(setDashboard);
  }, []);

  const revenuePipeline = useMemo(() => {
    if (!dashboard) {
      return 0;
    }

    return dashboard.clients.reduce((total, client) => total + client.monthlyRevenue, 0);
  }, [dashboard]);

  if (!dashboard) {
    return <main className="loading">Loading operations command center...</main>;
  }

  return (
    <main className="app-shell">
      <Sidebar />

      <section className="workspace" id="dashboard">
        <DashboardHeader />
        <MetricsGrid metrics={dashboard.metrics} revenuePipeline={revenuePipeline} />

        <section className="content-grid">
          <ClientHealthPanel clients={dashboard.clients} />
          <AiRecommendationsPanel recommendations={dashboard.recommendations} />
          <WorkflowIntelligencePanel workflows={dashboard.workflows} />
        </section>
      </section>
    </main>
  );
}
