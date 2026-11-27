import { useCallback } from "react";
import { useAuth } from "../../auth/hooks/useAuth";
import { useCollection } from "../../../hooks/useCollection";
import { subscribeToLogs } from "../services/logsService";
import type { Log } from "../../workout/schemas/workoutSchemas";

export function useLogs() {
  const { user } = useAuth();
  const uid = user?.uid;

  const subscribe = useCallback(
    (onData: (logs: Log[]) => void, onError: (error: Error) => void) => {
      if (!uid) {
        return () => {};
      }
      return subscribeToLogs(uid, onData, onError);
    },
    [uid],
  );

  const { items, isLoading, hasError } = useCollection(subscribe);

  return { logs: items, isLoading, hasError };
}
