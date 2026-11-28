import {
  collection,
  limit,
  onSnapshot,
  orderBy,
  query,
} from "firebase/firestore";
import { db } from "@/services/firebase";
import { logSchema } from "@/features/workout/schemas/workoutSchemas";
import type { QueryDocumentSnapshot } from "firebase/firestore";
import type { Log } from "@/features/workout/schemas/workoutSchemas";

export function toLog(snapshot: QueryDocumentSnapshot): Log {
  return { id: snapshot.id, ...logSchema.parse(snapshot.data()) };
}

export function subscribeToLogs(
  uid: string,
  onData: (logs: Log[]) => void,
  onError: (error: Error) => void,
) {
  return onSnapshot(
    query(
      collection(db, "users", uid, "logs"),
      orderBy("date", "desc"),
      limit(30),
    ),
    (snapshot) => {
      let logs: Log[];
      try {
        logs = snapshot.docs.map(toLog);
      } catch (err) {
        onError(err as Error);
        return;
      }
      onData(logs);
    },
    onError,
  );
}
