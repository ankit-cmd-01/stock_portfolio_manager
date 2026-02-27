function Loader({ label = "Loading...", fullScreen = false }) {
  return (
    <div
      className={`flex items-center justify-center ${
        fullScreen ? "min-h-screen" : "min-h-[200px]"
      }`}
    >
      <div className="glass-panel flex items-center gap-3 rounded-2xl px-5 py-3 shadow-card">
        <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-studio-accent border-t-transparent" />
        <span className="text-sm font-semibold tracking-wide text-studio-text">{label}</span>
      </div>
    </div>
  );
}

export default Loader;
