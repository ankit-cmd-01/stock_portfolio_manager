import { Link, useParams } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import api from "../api/axios";
import Loader from "../components/Loader";
import Navbar from "../components/Navbar";
import OpportunityBadge from "../components/OpportunityBadge";
import OpportunityCharts from "../components/OpportunityCharts";
import StockAnalyticsCards from "../components/StockAnalyticsCards";

function displayPrice(stockInfo) {
  const raw = stockInfo?.price ?? stockInfo?.current_price ?? stockInfo?.market_price;

  if (raw === null || raw === undefined || raw === "") {
    return "--";
  }

  if (typeof raw === "number" && Number.isFinite(raw)) {
    return `Rs ${raw.toFixed(2)}`;
  }

  const parsed = Number.parseFloat(String(raw).replace(/[^0-9.-]/g, ""));
  if (Number.isNaN(parsed)) {
    return String(raw);
  }

  return `Rs ${parsed.toFixed(2)}`;
}

function StockDetail() {
  const { id } = useParams();
  const [payload, setPayload] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDetail = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await api.get(`stocks/${id}/detail/`);
        setPayload(response.data || null);
      } catch (requestError) {
        setPayload(null);
        setError(requestError?.response?.data?.detail || "Unable to fetch stock details.");
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [id]);

  const stockInfo = payload?.stock_info || {};
  const historicalData = payload?.historical_data || {
    dates: [],
    pe_history: [],
    discount_history: [],
    opportunity_history: [],
  };

  const pageTitle = useMemo(() => {
    if (!stockInfo?.stock_name) {
      return "Stock Detail";
    }
    return `${stockInfo.stock_name} Analytics`;
  }, [stockInfo?.stock_name]);

  if (loading) {
    return <Loader fullScreen label="Loading stock details" />;
  }

  return (
    <div className="min-h-screen bg-studio-bg">
      <Navbar />

      <main className="mx-auto w-full max-w-7xl px-4 pb-10 pt-6 sm:px-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold text-studio-text">{pageTitle}</h1>
            <p className="mt-1 text-xs uppercase tracking-[0.14em] text-studio-muted">Stock Detail Endpoint Data</p>
          </div>
          <Link
            to="/dashboard"
            className="rounded-lg border border-studio-border bg-studio-accent px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-studio-surface transition hover:bg-studio-text"
          >
            Back to Dashboard
          </Link>
        </div>

        {error ? (
          <div className="mb-6 rounded-xl border border-studio-accent bg-studio-accent_soft px-4 py-3 text-sm text-studio-text">
            {error}
          </div>
        ) : null}

        <section className="glass-panel mb-6 rounded-2xl p-5 shadow-card">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-3xl font-extrabold text-studio-text">{stockInfo?.stock_name || "--"}</h2>
              <p className="mt-2 text-sm font-semibold tracking-wide text-studio-muted">{stockInfo?.ticker || "--"}</p>
              <p className="mt-1 text-lg font-bold text-studio-accent">Price: {displayPrice(stockInfo)}</p>
            </div>

            <OpportunityBadge
              peRatio={stockInfo?.pe_ratio}
              discountLevel={stockInfo?.discount_level}
              opportunityScore={stockInfo?.opportunity_score}
            />
          </div>
        </section>

        <div className="mb-6">
          <StockAnalyticsCards stockInfo={stockInfo} />
        </div>

        <OpportunityCharts historicalData={historicalData} />
      </main>
    </div>
  );
}

export default StockDetail;
