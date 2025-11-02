interface SummaryCardProps {
  label: string;
  value: string;
  helper?: string;
  trend?: {
    value: number;
    isPositive: boolean;
  };
}

export function SummaryCard({ label, value, helper, trend }: SummaryCardProps) {
  const trendPrefix = trend ? (trend.isPositive ? "+" : "-") : "";
  const trendClass = trend
    ? trend.isPositive
      ? "summary-card__trend summary-card__trend--positive"
      : "summary-card__trend summary-card__trend--negative"
    : undefined;

  return (
    <div className="summary-card">
      <p className="summary-card__label">{label}</p>
      <p className="summary-card__value">{value}</p>
      <div className="summary-card__footer">
        {trend && (
          <span className={trendClass}>
            {trendPrefix}
            {Math.abs(trend.value)}%
          </span>
        )}
        {helper && <span className="summary-card__helper">{helper}</span>}
      </div>
    </div>
  );
}
