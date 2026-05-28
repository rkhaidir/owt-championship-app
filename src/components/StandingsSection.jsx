import StandingRow from "./StandingRow";
import EmptyState from "./EmptyState";

function StandingsSection({ standings }) {
  if (!standings.length) {
    return <EmptyState text="Belum ada data standings untuk filter ini." />;
  }

  return (
    <div className="table-responsive">
      <table className="table table-dark-custom align-middle">
        <thead>
          <tr>
            <th style={{ width: 70 }}>Pos</th>
            <th>Driver</th>
            {/* <th>Team</th> */}
            <th className="text-end">Wins</th>
            <th className="text-end">Podiums</th>
            <th className="text-end">Points</th>
          </tr>
        </thead>

        <tbody>
          {standings.map((row) => (
            <StandingRow key={`${row.position}-${row.driver}`} row={row} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StandingsSection;
