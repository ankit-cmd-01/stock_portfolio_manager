function toNumber(value) {
  if (value === null || value === undefined || value === "") {
    return null;
  }

  if (typeof value === "number") {
    return Number.isFinite(value) ? value : null;
  }

  const parsed = Number.parseFloat(String(value).replace("%", ""));
  return Number.isNaN(parsed) ? null : parsed;
}

function OpportunityBadge({ peRatio, discountLevel, opportunityScore }) {
  const pe = toNumber(peRatio);
  const discount = toNumber(discountLevel);
  const opportunity = toNumber(opportunityScore);

  const isStrong =
    pe !== null &&
    discount !== null &&
    opportunity !== null &&
    pe <= 20 &&
    discount >= 15 &&
    opportunity >= 70;

  const text = isStrong ? "Strong Opportunity" : "Average Potential";
  const className = isStrong
    ? "border-studio-accent bg-studio-accent text-studio-surface"
    : "border-studio-border bg-studio-chip text-studio-text";

  return (
    <div className={`inline-flex items-center rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] ${className}`}>
      {text}
    </div>
  );
}

export default OpportunityBadge;
