import { workoutDraftSchema } from "@/features/workout/schemas/workoutSchemas";
import type { WorkoutExercise } from "@/features/workout/schemas/workoutSchemas";

function getDraftKey(uid: string, dayId: string) {
  return `lift-log:draft:${uid}:${dayId}`;
}

export function loadDraft(
  uid: string,
  dayId: string,
  today: string,
): WorkoutExercise[] | null {
  const key = getDraftKey(uid, dayId);
  try {
    const saved = localStorage.getItem(key);
    if (saved === null) return null;
    const result = workoutDraftSchema.safeParse(JSON.parse(saved));
    if (result.success && result.data.date === today) {
      return result.data.exercises;
    }
    localStorage.removeItem(key);
    return null;
  } catch (err) {
    console.error(err);
    return null;
  }
}

export function saveDraft(
  uid: string,
  dayId: string,
  today: string,
  exercises: WorkoutExercise[],
) {
  try {
    localStorage.setItem(
      getDraftKey(uid, dayId),
      JSON.stringify({ date: today, exercises }),
    );
  } catch (err) {
    console.error(err);
  }
}

export function clearDraft(uid: string, dayId: string) {
  try {
    localStorage.removeItem(getDraftKey(uid, dayId));
  } catch (err) {
    console.error(err);
  }
}
