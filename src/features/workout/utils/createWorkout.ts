import { createWorkoutExercise } from "./createWorkoutExercise";
import type { DayExercise } from "../../days/schemas/daysSchemas";
import type { WorkoutExercise } from "../schemas/workoutSchemas";

export function createWorkout(plan: DayExercise[]): WorkoutExercise[] {
  if (plan.length === 0) return [createWorkoutExercise()];
  return plan.map((exercise) => ({
    ...exercise,
    id: crypto.randomUUID(),
    sets: exercise.sets.map((set) => ({ ...set, done: false })),
  }));
}
