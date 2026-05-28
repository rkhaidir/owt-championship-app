function DashboardToolbar({ activeTab, onTabChange, search, onSearchChange }) {
  return (
    <div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-center gap-3 mb-4">
      <ul className="nav nav-pills" role="tablist" aria-label="Dashboard tabs">
        <li className="nav-item" role="presentation">
          <button
            className={`nav-link ${activeTab === "results" ? "active" : ""}`}
            type="button"
            onClick={() => onTabChange("results")}
          >
            <i className="bi bi-flag-fill me-1" />
            Hasil Balapan
          </button>
        </li>

        <li className="nav-item" role="presentation">
          <button
            className={`nav-link ${activeTab === "standings" ? "active" : ""}`}
            type="button"
            onClick={() => onTabChange("standings")}
          >
            <i className="bi bi-bar-chart-fill me-1" />
            Standings
          </button>
        </li>
      </ul>

      <input
        className="form-control search-input"
        type="search"
        placeholder="Cari driver / team..."
        aria-label="Cari driver atau team"
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
      />
    </div>
  );
}

export default DashboardToolbar;
