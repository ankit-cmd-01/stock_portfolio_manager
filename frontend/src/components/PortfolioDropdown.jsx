function PortfolioDropdown({ portfolios, selectedPortfolioId, onChange, disabled = false }) {
  return (
    <div className="glass-panel rounded-2xl p-4 shadow-card">
      <label
        htmlFor="portfolio-select"
        className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-studio-muted"
      >
        Select Portfolio Sector
      </label>

      <div className="relative">
        <select
          id="portfolio-select"
          value={selectedPortfolioId}
          onChange={(event) => onChange(event.target.value)}
          disabled={disabled}
          className="w-full appearance-none rounded-xl border-2 border-studio-border bg-studio-surface px-4 py-3.5 pr-10 text-base font-semibold text-studio-text outline-none shadow-sm transition focus:border-studio-accent focus:ring-2 focus:ring-studio-accent/20 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {portfolios.length === 0 ? (
            <option value="">No portfolio available</option>
          ) : (
            portfolios.map((portfolio) => (
              <option key={portfolio.id} value={portfolio.id}>
                {portfolio.sector}
              </option>
            ))
          )}
        </select>

        <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-studio-muted">
          <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path
              fillRule="evenodd"
              d="M5.23 7.21a.75.75 0 011.06.02L10 11.169l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.51a.75.75 0 01-1.08 0l-4.25-4.51a.75.75 0 01.02-1.06z"
              clipRule="evenodd"
            />
          </svg>
        </span>
      </div>
    </div>
  );
}

export default PortfolioDropdown;
