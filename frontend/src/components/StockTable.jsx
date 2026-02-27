function StockTable({
  stocks,
  totalStocks = 0,
  filteredStocks = 0,
  searchQuery = "",
  onSearchChange,
  currentPage = 1,
  totalPages = 1,
  pageSize = 20,
  onPreviousPage,
  onNextPage,
  selectedStockId,
  onRowClick,
  loading = false,
}) {
  const pageStart = filteredStocks === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const pageEnd = Math.min(currentPage * pageSize, filteredStocks);

  return (
    <section className="glass-panel animate-rise rounded-2xl p-4 shadow-card sm:p-5">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-lg font-bold text-studio-text">Sector Stocks</h2>

        <div className="flex w-full flex-col items-stretch gap-2 sm:w-auto sm:flex-row sm:items-center">
          <input
            type="text"
            value={searchQuery}
            onChange={(event) => onSearchChange?.(event.target.value)}
            placeholder="Search stock or ticker..."
            className="w-full rounded-lg border border-studio-border bg-studio-surface px-3 py-2 text-sm text-studio-text outline-none transition placeholder:text-studio-muted focus:border-studio-accent sm:w-72"
          />

          <span className="rounded-full bg-studio-chip px-3 py-1 text-xs font-semibold text-studio-accent">
            {filteredStocks}/{totalStocks} Stocks
          </span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full border-separate border-spacing-y-2 text-sm">
          <thead>
            <tr className="text-left text-[11px] uppercase tracking-[0.15em] text-studio-muted">
              <th className="px-3 py-2">Stock Name</th>
              <th className="px-3 py-2">Ticker</th>
              <th className="px-3 py-2">PE Ratio</th>
              <th className="px-3 py-2">Discount Level</th>
              <th className="px-3 py-2">Opportunity Score</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td className="px-3 py-7 text-center text-studio-muted" colSpan={5}>
                  Updating sector analytics...
                </td>
              </tr>
            ) : filteredStocks === 0 ? (
              <tr>
                <td className="px-3 py-7 text-center text-studio-muted" colSpan={5}>
                  No stocks matched your search.
                </td>
              </tr>
            ) : stocks.length === 0 ? (
              <tr>
                <td className="px-3 py-7 text-center text-studio-muted" colSpan={5}>
                  No stocks found for this page.
                </td>
              </tr>
            ) : (
              stocks.map((stock, index) => {
                const isSelected = String(stock.id) === String(selectedStockId);

                return (
                  <tr
                    key={stock.id}
                    onClick={() => onRowClick(stock.id)}
                    style={{ animationDelay: `${index * 35}ms` }}
                    className={`animate-rise cursor-pointer rounded-xl border transition ${
                      isSelected
                        ? "border-studio-accent bg-studio-accent_soft"
                        : "border-studio-border bg-studio-surface hover:border-studio-accent hover:bg-studio-chip"
                    }`}
                  >
                    <td className="rounded-l-xl px-3 py-3 font-semibold text-studio-text">{stock.stock_name}</td>
                    <td className="px-3 py-3 text-studio-muted">{stock.ticker}</td>
                    <td className="px-3 py-3 text-studio-muted">{stock.pe_ratio || "--"}</td>
                    <td className="px-3 py-3 text-studio-muted">{stock.discount_level || "--"}</td>
                    <td className="rounded-r-xl px-3 py-3 font-semibold text-studio-accent">
                      {stock.opportunity_score || "--"}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex flex-col gap-3 border-t border-studio-border pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-studio-muted">
          Showing {pageStart}-{pageEnd} of {filteredStocks}
        </p>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onPreviousPage}
            disabled={loading || currentPage <= 1}
            className="rounded-lg border border-studio-border bg-studio-surface px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-studio-text transition hover:border-studio-accent disabled:cursor-not-allowed disabled:opacity-50"
          >
            Previous
          </button>

          <span className="text-xs font-semibold text-studio-muted">
            Page {currentPage} of {totalPages}
          </span>

          <button
            type="button"
            onClick={onNextPage}
            disabled={loading || currentPage >= totalPages}
            className="rounded-lg border border-studio-border bg-studio-surface px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-studio-text transition hover:border-studio-accent disabled:cursor-not-allowed disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
}

export default StockTable;
