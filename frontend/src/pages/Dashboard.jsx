import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import Loader from "../components/Loader";
import Navbar from "../components/Navbar";
import PortfolioDropdown from "../components/PortfolioDropdown";
import StockTable from "../components/StockTable";

const PAGE_SIZE = 20;

function Dashboard() {
  const navigate = useNavigate();
  const [portfolios, setPortfolios] = useState([]);
  const [selectedPortfolioId, setSelectedPortfolioId] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [loadingPortfolios, setLoadingPortfolios] = useState(true);
  const [loadingAnalysis, setLoadingAnalysis] = useState(false);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const fetchPortfolios = async () => {
      setLoadingPortfolios(true);
      setError("");

      try {
        const response = await api.get("portfolios/");
        const items = Array.isArray(response.data) ? response.data : [];
        setPortfolios(items);

        if (items.length > 0) {
          setSelectedPortfolioId(String(items[0].id));
        } else {
          setSelectedPortfolioId("");
        }
      } catch (requestError) {
        setError(requestError?.response?.data?.detail || "Unable to fetch portfolios.");
      } finally {
        setLoadingPortfolios(false);
      }
    };

    fetchPortfolios();
  }, []);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedSearchQuery(searchQuery.trim());
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  useEffect(() => {
    if (!selectedPortfolioId) {
      setAnalysis(null);
      return;
    }

    const fetchAnalysis = async () => {
      setLoadingAnalysis(true);
      setError("");

      try {
        const params = {
          page: currentPage,
          page_size: PAGE_SIZE,
        };

        if (debouncedSearchQuery) {
          params.search = debouncedSearchQuery;
        }

        const response = await api.get(`portfolios/${selectedPortfolioId}/analysis/`, { params });
        const payload = response.data || {};
        setAnalysis(payload);

        if (payload.page && payload.page !== currentPage) {
          setCurrentPage(payload.page);
        }
      } catch (requestError) {
        setAnalysis(null);
        setError(requestError?.response?.data?.detail || "Unable to fetch portfolio analytics.");
      } finally {
        setLoadingAnalysis(false);
      }
    };

    fetchAnalysis();
  }, [selectedPortfolioId, currentPage, debouncedSearchQuery]);

  useEffect(() => {
    setSearchQuery("");
    setDebouncedSearchQuery("");
    setCurrentPage(1);
  }, [selectedPortfolioId]);

  const stocks = Array.isArray(analysis?.stocks) ? analysis.stocks : [];
  const totalStocks = Number(analysis?.total_stocks || 0);
  const totalPages = Math.max(1, Number(analysis?.total_pages || 1));
  const page = Number(analysis?.page || currentPage || 1);

  if (loadingPortfolios) {
    return <Loader fullScreen label="Loading dashboard" />;
  }

  return (
    <div className="min-h-screen bg-studio-bg">
      <Navbar />

      <main className="mx-auto w-full max-w-7xl px-4 pb-8 pt-6 sm:px-6">
        <div className="mb-6 grid gap-4 xl:grid-cols-[380px_1fr]">
          <PortfolioDropdown
            portfolios={portfolios}
            selectedPortfolioId={selectedPortfolioId}
            onChange={setSelectedPortfolioId}
            disabled={loadingAnalysis}
          />

          <div className="glass-panel rounded-2xl p-4 shadow-card">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-studio-muted">Active Portfolio</p>
            <h1 className="mt-2 text-2xl font-extrabold text-studio-text">
              {analysis?.portfolio_name || "No Portfolio"}
            </h1>
            <p className="mt-2 text-sm text-studio-muted">
              Sector: <span className="font-semibold text-studio-accent">{analysis?.sector || "--"}</span>
            </p>
          </div>
        </div>

        {error ? (
          <div className="mb-6 rounded-xl border border-studio-accent bg-studio-accent_soft px-4 py-3 text-sm text-studio-text">
            {error}
          </div>
        ) : null}

        <StockTable
          stocks={stocks}
          totalStocks={totalStocks}
          filteredStocks={totalStocks}
          searchQuery={searchQuery}
          onSearchChange={(value) => {
            setSearchQuery(value);
            setCurrentPage(1);
          }}
          currentPage={page}
          totalPages={totalPages}
          pageSize={PAGE_SIZE}
          onPreviousPage={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          onNextPage={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
          selectedStockId={null}
          loading={loadingAnalysis}
          onRowClick={(stockId) => navigate(`/stocks/${stockId}`)}
        />
      </main>
    </div>
  );
}

export default Dashboard;
