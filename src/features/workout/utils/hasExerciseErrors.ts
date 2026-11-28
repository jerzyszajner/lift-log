import { getExerciseErrors } from "./getExerciseErrors";
import type { WorkoutExercise } from "@/features/workout/schemas/workoutSchemas";

export function hasExerciseErrors(exercise: WorkoutExercise) {
  return getExerciseErrors([exercise]) !== null;
}
