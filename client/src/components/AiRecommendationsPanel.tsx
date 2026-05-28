import { Bot, CheckCircle2 } from "lucide-react";
import type { Recommendation } from "../lib/api";

type AiRecommendationsPanelProps = {
  recommendations: Recommendation[];
};

export function AiRecommendationsPanel({ recommendations }: AiRecommendationsPanelProps) {
  return (
    <article className="panel ai-panel" id="ai">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">AI assist</p>
          <h2>Recommended next actions</h2>
        </div>
        <Bot size={22} aria-hidden="true" />
      </div>
      <div className="recommendation-list">
        {recommendations.map((item) => (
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
  );
}
