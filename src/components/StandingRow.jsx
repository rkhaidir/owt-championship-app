import { positionClass } from "../utils/helpers";

function StandingRow({ row }) {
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
      </td>

      {/* <td>{row.team}</td> */}

      <td className="text-end">{row.wins || "0"}</td>
      <td className="text-end">{row.podiums || "0"}</td>
      <td className="text-end fw-bold fs-5">{row.points || "0"}</td>
    </tr>
  );
}

export default StandingRow;
