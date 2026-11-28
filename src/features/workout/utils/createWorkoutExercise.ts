import { defaultSet } from "@/features/days/schemas/daysSchemas";
import type { WorkoutExercise } from "@/features/workout/schemas/workoutSchemas";

export function createWorkoutExercise(): WorkoutExercise {
  return {
    id: crypto.randomUUID(),
    name: "",
    sets: [{ ...defaultSet, done: false }],
  };
}
