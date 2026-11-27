import { ErrorMessage } from "../../components/ErrorMessage/ErrorMessage";
import { ScreenHeader } from "../../components/ScreenHeader/ScreenHeader";
import { LogList } from "../../features/history/components/LogList/LogList";
import { useLogs } from "../../features/history/hooks/useLogs";

export function HistoryPage() {
  const { logs, isLoading, hasError } = useLogs();

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (hasError) {
    return <ErrorMessage>Could not load your history.</ErrorMessage>;
  }

  return (
    <div>
      <ScreenHeader title="History" />
      <LogList logs={logs} />
    </div>
  );
}
