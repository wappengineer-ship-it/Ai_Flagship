import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  AlertTriangle,
  Bot,
  BriefcaseBusiness,
  CheckCircle2,
  CircleDollarSign,
  Gauge,
  LayoutDashboard,
  Sparkles,
  TrendingUp,
  Workflow
} from "lucide-react";
import { MetricCard } from "./components/MetricCard";
import { getDashboardData, type DashboardData } from "./lib/api";

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0
});

function riskClass(risk: string) {
  return `pill ${risk.toLowerCase()}`;
}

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
      <aside className="sidebar" aria-label="Primary navigation">
        <div className="brand-mark">
          <BriefcaseBusiness size={22} aria-hidden="true" />
          <span>OpsPilot</span>
        </div>
        <nav>
          <a className="active" href="#dashboard">
            <LayoutDashboard size={18} aria-hidden="true" />
            Dashboard
          </a>
          <a href="#clients">
            <Activity size={18} aria-hidden="true" />
            Clients
          </a>
          <a href="#workflows">
            <Workflow size={18} aria-hidden="true" />
            Workflows
          </a>
          <a href="#ai">
            <Bot size={18} aria-hidden="true" />
            AI Assist
          </a>
        </nav>
      </aside>

      <section className="workspace" id="dashboard">
        <header className="topbar">
          <div>
            <p className="eyebrow">Business operations suite</p>
            <h1>AI-assisted command center for scaling service teams</h1>
          </div>
          <button type="button">
            <Sparkles size={18} aria-hidden="true" />
            Generate brief
          </button>
        </header>

        <section className="metrics-grid" aria-label="Business metrics">
          <MetricCard
            icon={CircleDollarSign}
            label="Monthly revenue"
            value={money.format(dashboard.metrics.revenue)}
            detail={`${money.format(revenuePipeline)} active portfolio`}
          />
          <MetricCard
            icon={Gauge}
            label="Client health"
            value={`${dashboard.metrics.clientHealth}%`}
            detail="Weighted by revenue and risk"
          />
          <MetricCard
            icon={AlertTriangle}
            label="Open risks"
            value={String(dashboard.metrics.openRisks)}
            detail="3 need executive attention"
          />
          <MetricCard
            icon={TrendingUp}
            label="Automation coverage"
            value={`${dashboard.metrics.automationCoverage}%`}
            detail="Across core workflows"
          />
        </section>

        <section className="content-grid">
          <article className="panel client-panel" id="clients">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">Portfolio</p>
                <h2>Client health monitor</h2>
              </div>
              <span className="panel-action">Live demo data</span>
            </div>
            <div className="client-list">
              {dashboard.clients.map((client) => (
                <div className="client-row" key={client.id}>
                  <div>
                    <strong>{client.name}</strong>
                    <span>
                      {client.industry} · Owner: {client.owner}
                    </span>
                  </div>
                  <div className="health-meter" aria-label={`${client.healthScore}% health`}>
                    <span style={{ width: `${client.healthScore}%` }} />
                  </div>
                  <strong>{money.format(client.monthlyRevenue)}</strong>
                  <span className={riskClass(client.risk)}>{client.risk}</span>
                </div>
              ))}
            </div>
          </article>

          <article className="panel ai-panel" id="ai">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">AI assist</p>
                <h2>Recommended next actions</h2>
              </div>
              <Bot size={22} aria-hidden="true" />
            </div>
            <div className="recommendation-list">
              {dashboard.recommendations.map((item) => (
                <div className="recommendation" key={item.id}>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <div>
                    <strong>{item.title}</strong>
                    <span>{item.impact}</span>
                  </div>
                  <span>{item.confidence}%</span>
                </div>
              ))}
            </div>
          </article>

          <article className="panel workflow-panel" id="workflows">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">Operations</p>
                <h2>Workflow intelligence</h2>
              </div>
            </div>
            <div className="workflow-grid">
              {dashboard.workflows.map((workflow) => (
                <div className="workflow-card" key={workflow.id}>
                  <span className={riskClass(workflow.status)}>{workflow.status}</span>
                  <strong>{workflow.name}</strong>
                  <div>
                    <span>{workflow.cycleTimeHours}h cycle</span>
                    <span>{workflow.automationRate}% automated</span>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </section>
      </section>
    </main>
  );
}
