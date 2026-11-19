import { defaultSet } from "../../days/schemas/daysSchemas";
import type { WorkoutExercise } from "../schemas/workoutSchemas";

export function createWorkoutExercise(): WorkoutExercise {
  return {
    id: crypto.randomUUID(),
    name: "",
    sets: [{ ...defaultSet, done: false }],
  };
}
