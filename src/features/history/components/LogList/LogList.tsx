import { Link } from "react-router";
import { ChevronRight } from "lucide-react";
import { formatSets } from "@/features/workout/utils/formatSets";
import { countSets } from "@/features/history/utils/countSets";
import { formatLogDate } from "@/features/history/utils/formatLogDate";
import type { Log } from "@/features/workout/schemas/workoutSchemas";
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
      {logs.map((log) => (
        <li key={log.id}>
          <Link className={styles.item} to={`/history/${log.id}`}>
            <div className={styles.info}>
              <p className={styles.date}>{formatLogDate(log.date)}</p>
              <p className={styles.name}>{log.dayName}</p>
              <p className={styles.meta}>
                {formatSets(countSets(log.exercises))}
              </p>
            </div>
            <ChevronRight className={styles.chevron} size={20} />
          </Link>
        </li>
      ))}
    </ul>
  );
}
