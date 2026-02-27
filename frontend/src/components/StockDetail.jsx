function formatValue(value, digits = 2) {
  if (typeof value !== "number" || Number.isNaN(value)) {
    return "N/A";
  }

  return value.toFixed(digits);
}

function StockDetail({ stock, metrics }) {
  return (
    <section className="glass-panel rounded-xl p-5 shadow-card">
      <h3 className="mb-4 text-lg font-semibold text-studio-text">Stock Detail</h3>

      {!stock ? (
        <p className="text-sm text-studio-muted">Select a stock to view details.</p>
      ) : (
        <div className="space-y-3">
          <div className="rounded-xl bg-studio-chip px-4 py-3">
            <p className="text-xs uppercase tracking-wide text-studio-muted">Stock</p>
            <p className="text-base font-semibold text-studio-text">{stock.stock_name}</p>
            <p className="text-sm text-studio-muted">{stock.ticker}</p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-studio-border px-4 py-3">
              <p className="text-xs uppercase tracking-wide text-studio-muted">PE Ratio</p>
              <p className="text-lg font-semibold text-studio-text">
                {formatValue(metrics?.pe_ratio)}
              </p>
            </div>

            <div className="rounded-xl border border-studio-border px-4 py-3">
              <p className="text-xs uppercase tracking-wide text-studio-muted">Discount Level</p>
              <p className="text-lg font-semibold text-studio-text">
                {metrics?.discount_ratio !== undefined && metrics?.discount_ratio !== null
                  ? `${formatValue(metrics.discount_ratio)}%`
                  : "N/A"}
              </p>
            </div>

            <div className="rounded-xl border border-studio-border px-4 py-3">
              <p className="text-xs uppercase tracking-wide text-studio-muted">
                Opportunity Score
              </p>
              <p className="text-lg font-semibold text-studio-text">
                {formatValue(metrics?.opportunity_score, 4)}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default StockDetail;
