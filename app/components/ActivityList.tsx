interface Activity {
  id: string;
  type: "call" | "demo" | "email" | "note";
  subject: string;
  contact: string;
  due: string;
}

const TYPE_LABELS: Record<Activity["type"], string> = {
  call: "Call",
  demo: "Demo",
  email: "Email",
  note: "Note"
};

export function ActivityList({ activities }: { activities: Activity[] }) {
  return (
    <section className="panel">
      <header className="panel__header">
        <h3>Upcoming Activities</h3>
        <button className="text-button" type="button">
          View all
        </button>
      </header>
      <ul className="activity-list">
        {activities.map((activity) => (
          <li key={activity.id} className="activity-list__item">
            <span className={`activity-list__type activity-list__type--${activity.type}`}>
              {TYPE_LABELS[activity.type]}
            </span>
            <div className="activity-list__details">
              <p className="activity-list__subject">{activity.subject}</p>
              <p className="activity-list__contact">{activity.contact}</p>
            </div>
            <time className="activity-list__due">{activity.due}</time>
          </li>
        ))}
      </ul>
    </section>
  );
}
