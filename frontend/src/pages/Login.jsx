import { Navigate, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Loader from "../components/Loader";
import { useAuth } from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { isAuthenticated, initializing, login } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/dashboard", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    const result = await login(username, password);

    if (result.success) {
      navigate("/dashboard", { replace: true });
    } else {
      setError(result.message || "Login failed.");
    }

    setSubmitting(false);
  };

  if (initializing) {
    return <Loader fullScreen label="Checking your session" />;
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-studio-bg px-4 py-12">
      <div className="glass-panel w-full max-w-md rounded-3xl p-8 shadow-card">
        <div className="mb-7">
          <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-md bg-studio-text text-sm font-extrabold text-studio-surface shadow-glow">
            AS
          </div>
          <h1 className="text-2xl font-extrabold text-studio-text">Ankit Stock Market Analyzer Solutions</h1>
          <p className="mt-2 text-sm text-studio-muted">
            Login with your Django superuser account.
          </p>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="username" className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-studio-muted">
              Username
            </label>
            <input
              id="username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              required
              className="w-full rounded-xl border border-studio-border bg-studio-surface px-4 py-3 text-sm text-studio-text outline-none transition focus:border-studio-accent"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-studio-muted">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              className="w-full rounded-xl border border-studio-border bg-studio-surface px-4 py-3 text-sm text-studio-text outline-none transition focus:border-studio-accent"
            />
          </div>

          {error ? (
            <div className="rounded-xl border border-studio-accent bg-studio-accent_soft px-3 py-2 text-sm text-studio-text">
              {error}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-xl border border-studio-border bg-studio-accent px-4 py-3 text-sm font-bold uppercase tracking-[0.14em] text-studio-surface transition hover:bg-studio-text disabled:cursor-not-allowed disabled:opacity-65"
          >
            {submitting ? "Signing In..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
