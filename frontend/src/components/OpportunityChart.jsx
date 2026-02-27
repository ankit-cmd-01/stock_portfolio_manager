import {
  CartesianGrid,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

function CustomTooltip({ active, payload }) {
  if (!active || !payload || payload.length === 0) {
    return null;
  }

  const point = payload[0].payload;

  return (
    <div className="rounded-xl border border-studio-border bg-studio-surface px-3 py-2 text-sm shadow-card">
      <p className="font-semibold text-studio-text">{point.stock_name}</p>
      <p className="text-studio-muted">PE: {Number(point.pe_ratio).toFixed(2)}</p>
      <p className="text-studio-muted">Discount: {Number(point.discount_ratio).toFixed(2)}%</p>
      <p className="text-studio-muted">
        Opportunity: {Number(point.opportunity_score).toFixed(4)}
      </p>
    </div>
  );
}

function OpportunityChart({ data }) {
  const hasData = Array.isArray(data) && data.length > 0;

  return (
    <section>
      <h3 className="mb-4 text-lg font-semibold text-studio-text">Opportunity Chart</h3>

      {!hasData ? (
        <p className="text-sm text-studio-muted">No chart data available for this portfolio.</p>
      ) : (
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 12, right: 20, bottom: 12, left: 0 }}>
              <CartesianGrid stroke="#E6E1D8" />
              <XAxis
                type="number"
                dataKey="pe_ratio"
                name="PE Ratio"
                stroke="#6E7683"
                tick={{ fontSize: 12 }}
              />
              <YAxis
                type="number"
                dataKey="discount_ratio"
                name="Discount Level"
                stroke="#6E7683"
                tick={{ fontSize: 12 }}
              />
              <Tooltip cursor={{ strokeDasharray: "4 4" }} content={<CustomTooltip />} />
              <Scatter data={data} fill="#D6795A" />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  );
}

export default OpportunityChart;
