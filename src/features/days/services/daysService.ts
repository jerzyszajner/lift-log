import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  updateDoc,
} from "firebase/firestore";
import { db } from "@/services/firebase";
import { daySchema } from "@/features/days/schemas/daysSchemas";
import type { QueryDocumentSnapshot } from "firebase/firestore";
import type {
  DayExercise,
  DayFormValues,
  Day,
  DayData,
} from "@/features/days/schemas/daysSchemas";

export function toDay(snapshot: QueryDocumentSnapshot): Day {
  return { id: snapshot.id, ...daySchema.parse(snapshot.data()) };
}

export function subscribeToDays(
  uid: string,
  onData: (days: Day[]) => void,
  onError: (error: Error) => void,
) {
  return onSnapshot(
    query(collection(db, "users", uid, "days"), orderBy("weekday")),
    (snapshot) => {
      let days: Day[];
      try {
        days = snapshot.docs.map(toDay);
      } catch (err) {
        onError(err as Error);
        return;
      }
      onData(days);
    },
    onError,
  );
}

export function addDay(uid: string, values: DayFormValues) {
  const data: DayData = {
    name: values.name,
    weekday: values.weekday,
    exercises: [],
  };
  return addDoc(collection(db, "users", uid, "days"), data);
}

export function updateDay(uid: string, id: string, values: DayFormValues) {
  return updateDoc(doc(db, "users", uid, "days", id), {
    name: values.name,
    weekday: values.weekday,
  });
}

export function updateExercises(
  uid: string,
  id: string,
  exercises: DayExercise[],
) {
  return updateDoc(doc(db, "users", uid, "days", id), { exercises });
}

export function deleteDay(uid: string, id: string) {
  return deleteDoc(doc(db, "users", uid, "days", id));
}
