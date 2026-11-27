import { Link } from "react-router";
import { formatLogDate } from "../../utils/formatLogDate";
import type { Log } from "../../../workout/schemas/workoutSchemas";

type LogListProps = {
  logs: Log[];
};

export function LogList({ logs }: LogListProps) {
  if (logs.length === 0) {
    return <p>No workouts yet.</p>;
  }

  return (
    <ul>
      {logs.map((log) => (
        <li key={log.id}>
          <Link to={`/history/${log.id}`}>
            <p>{formatLogDate(log.date)}</p>
            <p>{log.dayName}</p>
            <p>
              {log.exercises.length}{" "}
              {log.exercises.length === 1 ? "exercise" : "exercises"}
            </p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
