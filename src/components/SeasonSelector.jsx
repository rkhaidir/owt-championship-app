function SeasonSelector({ seasons, currentSeason, onSeasonChange }) {
  return (
    <div className="glass-card p-3">
      <label htmlFor="seasonSelect" className="form-label text-white-50 mb-2">
        Pilih Musim
      </label>

      <select
        id="seasonSelect"
        className="form-select form-select-lg"
        value={currentSeason}
        onChange={(event) => onSeasonChange(event.target.value)}
      >
        {seasons.map((item) => (
          <option key={item.season} value={item.season}>
            {item.label || item.season}
          </option>
        ))}
      </select>
    </div>
  );
}

export default SeasonSelector;
