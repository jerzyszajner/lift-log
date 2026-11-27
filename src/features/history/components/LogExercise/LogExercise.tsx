import type { DayExercise } from "../../../days/schemas/daysSchemas";

type LogExerciseProps = {
  exercise: DayExercise;
};

export function LogExercise({ exercise }: LogExerciseProps) {
  return (
    <section>
      <h2>{exercise.name}</h2>
      <ul>
        {exercise.sets.map((set, index) => (
          <li key={index}>
            Set {index + 1}: {set.weight} kg × {set.reps}
          </li>
        ))}
      </ul>
    </section>
  );
}
