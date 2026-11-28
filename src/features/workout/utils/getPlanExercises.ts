import type { DayExercise } from "@/features/days/schemas/daysSchemas";
import type { WorkoutExercise } from "@/features/workout/schemas/workoutSchemas";

export function getPlanExercises(workout: WorkoutExercise[]): DayExercise[] {
  return workout.map((exercise) => ({
    name: exercise.name.trim(),
    sets: exercise.sets.map(({ reps, weight }) => ({ reps, weight })),
  }));
}
