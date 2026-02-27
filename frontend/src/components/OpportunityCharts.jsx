import { useMemo, useState } from "react";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

function OpportunityCharts({ historicalData }) {
  const [series, setSeries] = useState({
    pe: true,
    discount: true,
    opportunity: true,
  });

  const chartData = useMemo(() => {
    const dates = historicalData?.dates || [];
    const pe = historicalData?.pe_history || [];
    const discount = historicalData?.discount_history || [];
    const opportunity = historicalData?.opportunity_history || [];

    return dates.map((date, index) => ({
      date,
      pe: pe[index] ?? null,
      discount: discount[index] ?? null,
      opportunity: opportunity[index] ?? null,
    }));
  }, [historicalData]);

  const hasData = chartData.length > 0;

  const toggle = (key) => {
    setSeries((previous) => ({
      ...previous,
      [key]: !previous[key],
    }));
  };

  return (
    <section className="glass-panel rounded-2xl p-5 shadow-card">
      <div className="mb-4 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="text-lg font-bold text-studio-text">3-Month Analytics Trend</h3>
          <p className="text-xs uppercase tracking-[0.14em] text-studio-muted">
            PE, Discount, Opportunity
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => toggle("pe")}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold uppercase tracking-wide transition ${
              series.pe
                ? "border-studio-accent bg-studio-accent text-studio-surface"
                : "border-studio-border bg-studio-surface text-studio-muted"
            }`}
          >
            PE
          </button>
          <button
            type="button"
            onClick={() => toggle("discount")}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold uppercase tracking-wide transition ${
              series.discount
                ? "border-studio-accent bg-studio-accent text-studio-surface"
                : "border-studio-border bg-studio-surface text-studio-muted"
            }`}
          >
            Discount
          </button>
          <button
            type="button"
            onClick={() => toggle("opportunity")}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold uppercase tracking-wide transition ${
              series.opportunity
                ? "border-studio-accent bg-studio-accent text-studio-surface"
                : "border-studio-border bg-studio-surface text-studio-muted"
            }`}
          >
            Opportunity
          </button>
        </div>
      </div>

      {!hasData ? (
        <div className="rounded-xl border border-studio-border bg-studio-surface px-4 py-8 text-center text-sm text-studio-muted">
          No historical data available.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <div className="h-[380px] min-w-[920px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 12, right: 20, left: 4, bottom: 0 }}>
                <CartesianGrid stroke="#E6E1D8" vertical={false} />
                <XAxis
                  dataKey="date"
                  minTickGap={24}
                  stroke="#6E7683"
                  tick={{ fontSize: 11 }}
                />
                <YAxis
                  stroke="#6E7683"
                  tick={{ fontSize: 11 }}
                  width={46}
                />
                <Tooltip
                  contentStyle={{
                    background: "#FFFFFF",
                    border: "1px solid #E6E1D8",
                    borderRadius: "10px",
                    color: "#101010",
                  }}
                />
                <Legend wrapperStyle={{ fontSize: "12px", color: "#6E7683" }} />
                {series.pe ? (
                  <Line
                    type="monotone"
                    dataKey="pe"
                    name="PE Ratio"
                    stroke="#101010"
                    strokeWidth={2.2}
                    dot={false}
                    isAnimationActive
                  />
                ) : null}
                {series.discount ? (
                  <Line
                    type="monotone"
                    dataKey="discount"
                    name="Discount Level"
                    stroke="#D6795A"
                    strokeWidth={2.2}
                    dot={false}
                    isAnimationActive
                  />
                ) : null}
                {series.opportunity ? (
                  <Line
                    type="monotone"
                    dataKey="opportunity"
                    name="Opportunity Score"
                    stroke="#6E7683"
                    strokeWidth={2.4}
                    dot={false}
                    isAnimationActive
                  />
                ) : null}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </section>
  );
}

export default OpportunityCharts;
