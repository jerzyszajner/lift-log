import { createWorkoutExercise } from "./createWorkoutExercise";
import type { DayExercise } from "@/features/days/schemas/daysSchemas";
import type { WorkoutExercise } from "@/features/workout/schemas/workoutSchemas";

export function createWorkout(plan: DayExercise[]): WorkoutExercise[] {
  if (plan.length === 0) return [{ ...createWorkoutExercise(), id: "plan-0" }];
  return plan.map((exercise, index) => ({
    id: `plan-${index}`,
    name: exercise.name,
    sets: exercise.sets.map((set) => ({ ...set, done: false })),
  }));
}
