function parseToPercent(value) {
  if (value === null || value === undefined || value === "") {
    return "--";
  }

  if (typeof value === "string") {
    const numeric = Number.parseFloat(value.replace("%", ""));
    return Number.isNaN(numeric) ? "--" : `${numeric.toFixed(2)}%`;
  }

  if (typeof value === "number" && Number.isFinite(value)) {
    return `${value.toFixed(2)}%`;
  }

  return "--";
}

function StockAnalyticsCards({ stockInfo }) {
  const cards = [
    {
      title: "PE Ratio",
      value: parseToPercent(stockInfo?.pe_ratio),
      description:
        "Price to Earnings ratio indicates how much investors are willing to pay per unit of earnings.",
    },
    {
      title: "Discount Level",
      value: parseToPercent(stockInfo?.discount_level),
      description: "Discount level shows how far the stock price is below its recent high.",
    },
    {
      title: "Opportunity Score",
      value: parseToPercent(stockInfo?.opportunity_score),
      description:
        "Opportunity score reflects overall potential based on valuation and price discount.",
    },
  ];

  return (
    <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      {cards.map((card) => (
        <article key={card.title} className="glass-panel rounded-2xl p-5 shadow-card">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-studio-muted">{card.title}</p>
          <p className="mt-3 text-2xl font-extrabold text-studio-accent">{card.value}</p>
          <p className="mt-4 text-sm leading-relaxed text-studio-muted">{card.description}</p>
        </article>
      ))}
    </section>
  );
}

export default StockAnalyticsCards;
