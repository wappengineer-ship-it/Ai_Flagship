import { AlertTriangle, CircleDollarSign, Gauge, TrendingUp } from "lucide-react";
import type { DashboardData } from "../lib/api";
import { money } from "../lib/formatters";
import { MetricCard } from "./MetricCard";

type MetricsGridProps = {
  metrics: DashboardData["metrics"];
  revenuePipeline: number;
};

export function MetricsGrid({ metrics, revenuePipeline }: MetricsGridProps) {
  return (
    <section className="metrics-grid" aria-label="Business metrics">
      <MetricCard
        icon={CircleDollarSign}
        label="Monthly revenue"
        value={money.format(metrics.revenue)}
        detail={`${money.format(revenuePipeline)} active portfolio`}
      />
      <MetricCard
        icon={Gauge}
        label="Client health"
        value={`${metrics.clientHealth}%`}
        detail="Weighted by revenue and risk"
      />
      <MetricCard
        icon={AlertTriangle}
        label="Open risks"
        value={String(metrics.openRisks)}
        detail="3 need executive attention"
      />
      <MetricCard
        icon={TrendingUp}
        label="Automation coverage"
        value={`${metrics.automationCoverage}%`}
        detail="Across core workflows"
      />
    </section>
  );
}
