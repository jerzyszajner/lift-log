import type { DayExercise } from "../../days/schemas/daysSchemas";
import type { WorkoutExercise } from "../schemas/workoutSchemas";

export function getPlanExercises(workout: WorkoutExercise[]): DayExercise[] {
  return workout.map((exercise) => ({
    name: exercise.name.trim(),
    sets: exercise.sets.map(({ reps, weight }) => ({ reps, weight })),
  }));
}
