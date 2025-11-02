import { SummaryCard } from "./components/SummaryCard";
import { PipelineColumn } from "./components/PipelineColumn";
import { DealTable } from "./components/DealTable";
import { ActivityList } from "./components/ActivityList";

const summaryMetrics = [
  {
    label: "Monthly Revenue",
    value: "$84,300",
    helper: "Projected $112k",
    trend: { value: 12.4, isPositive: true }
  },
  {
    label: "Open Deals",
    value: "32",
    helper: "8 closing this week",
    trend: { value: 5.2, isPositive: true }
  },
  {
    label: "Close Rate",
    value: "28%",
    helper: "Target 30%",
    trend: { value: 1.8, isPositive: false }
  },
  {
    label: "Avg Deal Size",
    value: "$7,040",
    helper: "Last month $6,200"
  }
];

const pipeline = [
  {
    stage: "Qualified",
    deals: [
      {
        id: "d1",
        name: "Workspace rollout",
        company: "Acme Co",
        value: "$12,500",
        probability: 35
      },
      {
        id: "d2",
        name: "Analytics migration",
        company: "Signal Industries",
        value: "$8,400",
        probability: 30
      }
    ]
  },
  {
    stage: "Proposal",
    deals: [
      {
        id: "d3",
        name: "Multi-site enablement",
        company: "Northwind",
        value: "$17,900",
        probability: 55
      },
      {
        id: "d4",
        name: "Renewal + upsell",
        company: "Cloud Pier",
        value: "$6,200",
        probability: 45
      }
    ]
  },
  {
    stage: "Negotiation",
    deals: [
      {
        id: "d5",
        name: "Security bundle",
        company: "Lumenex",
        value: "$21,600",
        probability: 75
      },
      {
        id: "d6",
        name: "Pilot conversion",
        company: "Brightline",
        value: "$9,800",
        probability: 70
      }
    ]
  },
  {
    stage: "Closed Won",
    deals: [
      {
        id: "d7",
        name: "Enterprise expansion",
        company: "Mariner",
        value: "$29,700",
        probability: 100
      }
    ]
  }
];

const topDeals = [
  {
    id: "d5",
    name: "Security bundle",
    company: "Lumenex",
    value: "$21,600",
    stage: "Negotiation",
    owner: "Samir"
  },
  {
    id: "d1",
    name: "Workspace rollout",
    company: "Acme Co",
    value: "$12,500",
    stage: "Qualified",
    owner: "Jasmine"
  },
  {
    id: "d3",
    name: "Multi-site enablement",
    company: "Northwind",
    value: "$17,900",
    stage: "Proposal",
    owner: "Alex"
  },
  {
    id: "d8",
    name: "Support migration",
    company: "Everbright",
    value: "$15,200",
    stage: "Proposal",
    owner: "Samir"
  }
];

const activities = [
  {
    id: "a1",
    type: "call" as const,
    subject: "Quarterly alignment",
    contact: "Taylor @ Northwind",
    due: "Today, 3:00 PM"
  },
  {
    id: "a2",
    type: "demo" as const,
    subject: "Workflow automation walk-through",
    contact: "Jules @ Acme",
    due: "Tomorrow, 10:30 AM"
  },
  {
    id: "a3",
    type: "email" as const,
    subject: "Pricing revision follow-up",
    contact: "Ivy @ Lumenex",
    due: "Tomorrow, 4:00 PM"
  }
];

export default function DashboardPage() {
  return (
    <main className="dashboard">
      <header className="dashboard__header">
        <div>
          <p className="dashboard__eyebrow">Pipeline overview</p>
          <h1>Revenue CRM</h1>
        </div>
        <div className="dashboard__actions">
          <button type="button" className="secondary-button">
            Share
          </button>
          <button type="button" className="primary-button">
            New deal
          </button>
        </div>
      </header>

      <section className="summary-grid">
        {summaryMetrics.map((metric) => (
          <SummaryCard
            key={metric.label}
            label={metric.label}
            value={metric.value}
            helper={metric.helper}
            trend={metric.trend}
          />
        ))}
      </section>

      <section className="pipeline-grid">
        {pipeline.map((stage) => (
          <PipelineColumn key={stage.stage} stage={stage.stage} deals={stage.deals} />
        ))}
      </section>

      <section className="bottom-grid">
        <DealTable deals={topDeals} />
        <ActivityList activities={activities} />
      </section>
    </main>
  );
}
