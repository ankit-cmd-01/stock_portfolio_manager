import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigate("/login", { replace: true });
  };

  return (
    <header className="sticky top-0 z-30 border-b border-studio-border bg-studio-surface">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-3 items-center gap-3 px-4 py-4 sm:px-6">
        <div className="justify-self-start">
          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-studio-text text-sm font-extrabold tracking-wide text-studio-surface shadow-glow">
            AS
          </div>
        </div>

        <div className="text-center">
          <p className="text-sm font-semibold leading-none text-studio-text sm:text-lg md:text-2xl">
            Ankit Stock Market Analyzer Solutions
          </p>
          <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-studio-muted">
            Quant Dashboard
          </p>
        </div>

        <div className="justify-self-end">
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-lg border border-studio-border bg-studio-accent px-4 py-2 text-xs font-semibold uppercase tracking-wide text-studio-surface transition hover:bg-studio-text"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
