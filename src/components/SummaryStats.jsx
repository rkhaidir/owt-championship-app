function SummaryStats({ stats }) {
  const items = [
    { label: "Rounds", value: stats.rounds },
    { label: "Races", value: stats.races },
    { label: "Drivers", value: stats.drivers },
    { label: "Leader", value: stats.leader },
  ];

  return (
    <div className="row g-3 mt-4">
      {items.map((item) => (
        <div className="col-6 col-lg-3" key={item.label}>
          <div className="stat-card">
            <div className="stat-value">{item.value}</div>
            <div className="stat-label">{item.label}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default SummaryStats;
