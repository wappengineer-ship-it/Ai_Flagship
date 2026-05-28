import type { Workflow } from "../lib/api";
import { pillClass } from "../lib/formatters";

type WorkflowIntelligencePanelProps = {
  workflows: Workflow[];
};

export function WorkflowIntelligencePanel({ workflows }: WorkflowIntelligencePanelProps) {
  return (
    <article className="panel workflow-panel" id="workflows">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Operations</p>
          <h2>Workflow intelligence</h2>
        </div>
      </div>
      <div className="workflow-grid">
        {workflows.map((workflow) => (
          <div className="workflow-card" key={workflow.id}>
            <span className={pillClass(workflow.status)}>{workflow.status}</span>
            <strong>{workflow.name}</strong>
            <div>
              <span>{workflow.cycleTimeHours}h cycle</span>
              <span>{workflow.automationRate}% automated</span>
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}
