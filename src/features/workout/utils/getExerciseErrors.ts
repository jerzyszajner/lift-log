import { z } from "zod";
import { dayExerciseSchema } from "@/features/days/schemas/daysSchemas";
import type { WorkoutExercise } from "@/features/workout/schemas/workoutSchemas";

export type ExerciseErrors = {
  name?: string;
  sets: (string | undefined)[];
};

export function getExerciseErrors(
  workout: WorkoutExercise[],
): ExerciseErrors[] | null {
  const result = z.array(dayExerciseSchema).safeParse(workout);
  if (result.success) return null;

  const errors: ExerciseErrors[] = workout.map((exercise) => ({
    sets: exercise.sets.map(() => undefined),
  }));
  for (const issue of result.error.issues) {
    const [index, field, setIndex] = issue.path;
    if (typeof index !== "number") continue;
    const exerciseErrors = errors[index];
    if (field === "name") {
      exerciseErrors.name ??= issue.message;
    }
    if (field === "sets" && typeof setIndex === "number") {
      exerciseErrors.sets[setIndex] ??= issue.message;
    }
  }
  return errors;
}
