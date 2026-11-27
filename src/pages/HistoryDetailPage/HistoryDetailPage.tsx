import { useParams } from "react-router";
import { BackLink } from "../../components/BackLink/BackLink";
import { ErrorMessage } from "../../components/ErrorMessage/ErrorMessage";
import { ScreenHeader } from "../../components/ScreenHeader/ScreenHeader";
import { LogExercise } from "../../features/history/components/LogExercise/LogExercise";
import { useLogs } from "../../features/history/hooks/useLogs";
import { formatLogDate } from "../../features/history/utils/formatLogDate";
import styles from "./HistoryDetailPage.module.css";

export function HistoryDetailPage() {
  const { logId } = useParams();
  const { logs, isLoading, hasError } = useLogs();
  const log = logs.find((item) => item.id === logId);

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (hasError && !log) {
    return <ErrorMessage>Could not load your workout.</ErrorMessage>;
  }

  if (!log) {
    return (
      <main className={styles.page}>
        <ScreenHeader
          title="Workout not found"
          back={<BackLink to="/history" label="History" />}
        />
        <p className={styles.message}>This workout does not exist.</p>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <ScreenHeader
        title={log.dayName}
        back={<BackLink to="/history" label="History" />}
      >
        <p className={styles.date}>{formatLogDate(log.date)}</p>
      </ScreenHeader>
      {log.exercises.map((exercise, index) => (
        <LogExercise key={index} exercise={exercise} />
      ))}
    </main>
  );
}
