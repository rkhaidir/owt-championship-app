import ResultRow from "./ResultRow";
import { formatDate } from "../utils/helpers";

function RaceCard({ raceName, roundInfo, rows }) {
  return (
    <div className="glass-card race-card h-100">
      <div className="race-header">
        <div>
          <h3 className="h5 mb-1">{raceName}</h3>

          <div className="text-white-50 small">
            {roundInfo?.circuit || "-"}
            {roundInfo?.date ? ` • ${formatDate(roundInfo.date)}` : ""}
          </div>
        </div>

        <span className="badge-soft">
          <i className="bi bi-flag me-1" />
          {roundInfo?.roundName || "Round"}
        </span>
      </div>

      <div className="table-responsive">
        <table className="table table-dark-custom align-middle">
          <thead>
            <tr>
              <th style={{ width: 70 }}>Pos</th>
              <th>Driver</th>
              {/* <th>Team</th> */}
              <th className="text-end">Pts</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((row) => (
              <ResultRow
                key={`${row.race}-${row.position}-${row.driver}`}
                row={row}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default RaceCard;
