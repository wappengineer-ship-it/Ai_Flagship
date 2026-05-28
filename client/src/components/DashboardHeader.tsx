import { Sparkles } from "lucide-react";

export function DashboardHeader() {
  return (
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
  );
}
