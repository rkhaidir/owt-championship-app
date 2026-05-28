import RaceCard from "./RaceCard";
import EmptyState from "./EmptyState";
import { groupBy } from "../utils/helpers";

function ResultsSection({ rounds, currentRound, onRoundChange, results }) {
  const selectedRound = rounds.find((item) => item.round === currentRound);

  const roundResults = results
    .filter((item) => item.round === currentRound)
    .sort((a, b) => Number(a.position) - Number(b.position));

  const races = groupBy(roundResults, (item) => item.race || "Race");

  const raceEntries = Object.entries(races).sort(([a], [b]) =>
    a.localeCompare(b, undefined, { numeric: true }),
  );

  if (!rounds.length) {
    return <EmptyState text="Belum ada data round untuk musim ini." />;
  }

  return (
    <div>
      <div className="d-flex flex-wrap gap-2 mb-4">
        {rounds.map((item) => (
          <button
            key={item.round}
            className={`round-button ${
              item.round === currentRound ? "active" : ""
            }`}
            type="button"
            onClick={() => onRoundChange(item.round)}
          >
            {item.roundName || `Round ${item.round}`}
          </button>
        ))}
      </div>

      {!raceEntries.length ? (
        <EmptyState text="Belum ada data hasil balapan untuk filter ini." />
      ) : (
        <div className="row g-4">
          {raceEntries.map(([raceName, rows]) => (
            <div className="col-lg-6" key={raceName}>
              <RaceCard
                raceName={raceName}
                roundInfo={selectedRound}
                rows={rows}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ResultsSection;
