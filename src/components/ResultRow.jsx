import { positionClass } from "../utils/helpers";

function ResultRow({ row }) {
  const position = Number(row.position);

  return (
    <tr>
      <td>
        <span className={`position-pill ${positionClass(position)}`}>
          {row.position}
        </span>
      </td>

      <td>
        <div className="driver-name">{row.driver}</div>
        {/* <div className="team-name d-md-none">{row.team}</div> */}
      </td>

      {/* <td className="d-none d-md-table-cell">{row.team}</td> */}

      <td className="text-end fw-bold">{row.points || "0"}</td>
    </tr>
  );
}

export default ResultRow;
