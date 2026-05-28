import { Activity, Bot, BriefcaseBusiness, LayoutDashboard, Workflow } from "lucide-react";

export function Sidebar() {
  return (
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
  );
}
