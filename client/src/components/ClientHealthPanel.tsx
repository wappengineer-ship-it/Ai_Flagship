import type { ClientHealth } from "../lib/api";
import { money, pillClass } from "../lib/formatters";

type ClientHealthPanelProps = {
  clients: ClientHealth[];
};

export function ClientHealthPanel({ clients }: ClientHealthPanelProps) {
  return (
    <article className="panel client-panel" id="clients">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Portfolio</p>
          <h2>Client health monitor</h2>
        </div>
        <span className="panel-action">Live demo data</span>
      </div>
      <div className="client-list">
        {clients.map((client) => (
          <div className="client-row" key={client.id}>
            <div>
              <strong>{client.name}</strong>
              <span>
                {client.industry} - Owner: {client.owner}
              </span>
            </div>
            <div className="health-meter" aria-label={`${client.healthScore}% health`}>
              <span style={{ width: `${client.healthScore}%` }} />
            </div>
            <strong>{money.format(client.monthlyRevenue)}</strong>
            <span className={pillClass(client.risk)}>{client.risk}</span>
          </div>
        ))}
      </div>
    </article>
  );
}
