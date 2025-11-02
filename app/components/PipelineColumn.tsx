interface Deal {
  id: string;
  name: string;
  company: string;
  value: string;
  probability: number;
}

interface PipelineColumnProps {
  stage: string;
  deals: Deal[];
}

export function PipelineColumn({ stage, deals }: PipelineColumnProps) {
  return (
    <section className="pipeline-column">
      <header className="pipeline-column__header">
        <h3>{stage}</h3>
        <span>{deals.length} deals</span>
      </header>
      <ul className="pipeline-column__list">
        {deals.map((deal) => (
          <li key={deal.id} className="pipeline-card">
            <div>
              <p className="pipeline-card__title">{deal.name}</p>
              <p className="pipeline-card__meta">{deal.company}</p>
            </div>
            <div className="pipeline-card__footer">
              <span className="pipeline-card__value">{deal.value}</span>
              <span className="pipeline-card__probability">
                {deal.probability}%
              </span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
