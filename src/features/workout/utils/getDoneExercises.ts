import type { DayExercise } from "@/features/days/schemas/daysSchemas";
import type { WorkoutExercise } from "@/features/workout/schemas/workoutSchemas";

export function getDoneExercises(workout: WorkoutExercise[]): DayExercise[] {
  return workout
    .map((exercise) => ({
      name: exercise.name.trim(),
      sets: exercise.sets
        .filter((set) => set.done)
        .map(({ reps, weight }) => ({ reps, weight })),
    }))
    .filter((exercise) => exercise.sets.length > 0);
}
