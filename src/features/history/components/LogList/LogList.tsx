import { Link } from "react-router";
import { ChevronRight, Clock } from "lucide-react";
import { EmptyState } from "@/components/EmptyState/EmptyState";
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
    return (
      <EmptyState
        icon={<Clock size={28} />}
        title="No workouts yet"
        description="Finish a workout and it will show up here."
      />
    );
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
