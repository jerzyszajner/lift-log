import { Link } from "react-router";
import { ChevronRight } from "lucide-react";
import { formatSets } from "../../../workout/utils/formatSets";
import { countSets } from "../../utils/countSets";
import { formatLogDate } from "../../utils/formatLogDate";
import type { Log } from "../../../workout/schemas/workoutSchemas";
import styles from "./LogList.module.css";

type LogListProps = {
  logs: Log[];
};

export function LogList({ logs }: LogListProps) {
  if (logs.length === 0) {
    return <p className={styles.empty}>No workouts yet.</p>;
  }

  return (
    <ul className={styles.list}>
      {logs.map((log) => {
        const date = formatLogDate(log.date);
        const sets = formatSets(countSets(log.exercises));
        const label = `${log.dayName}, ${date}, ${sets}`;

        return (
          <li key={log.id}>
            <Link
              className={styles.item}
              to={`/history/${log.id}`}
              aria-label={label}
            >
              <div className={styles.info}>
                <p className={styles.date}>{date}</p>
                <p className={styles.name}>{log.dayName}</p>
                <p className={styles.meta}>{sets}</p>
              </div>
              <ChevronRight className={styles.chevron} size={20} />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
