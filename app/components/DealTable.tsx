interface Deal {
  id: string;
  name: string;
  company: string;
  value: string;
  stage: string;
  owner: string;
}

export function DealTable({ deals }: { deals: Deal[] }) {
  return (
    <section className="panel">
      <header className="panel__header">
        <h3>Top Deals</h3>
        <button className="text-button" type="button">
          Export
        </button>
      </header>
      <div className="table-wrapper">
        <table className="deals-table">
          <thead>
            <tr>
              <th align="left">Deal</th>
              <th align="left">Company</th>
              <th align="left">Stage</th>
              <th align="left">Owner</th>
              <th align="right">Value</th>
            </tr>
          </thead>
          <tbody>
            {deals.map((deal) => (
              <tr key={deal.id}>
                <td>{deal.name}</td>
                <td>{deal.company}</td>
                <td>
                  <span className="badge">{deal.stage}</span>
                </td>
                <td>{deal.owner}</td>
                <td align="right">{deal.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
