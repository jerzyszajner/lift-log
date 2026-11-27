import type { DayExercise } from "../../days/schemas/daysSchemas";

export function countSets(exercises: DayExercise[]) {
  return exercises.reduce((total, exercise) => total + exercise.sets.length, 0);
}
