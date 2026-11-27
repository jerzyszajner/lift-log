import { getExerciseErrors } from "./getExerciseErrors";
import type { WorkoutExercise } from "../schemas/workoutSchemas";

export function hasExerciseErrors(exercise: WorkoutExercise) {
  return getExerciseErrors([exercise]) !== null;
}
