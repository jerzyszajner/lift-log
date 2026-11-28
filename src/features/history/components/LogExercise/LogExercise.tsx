import type { DayExercise } from "@/features/days/schemas/daysSchemas";
import styles from "./LogExercise.module.css";

type LogExerciseProps = {
  exercise: DayExercise;
};

export function LogExercise({ exercise }: LogExerciseProps) {
  return (
    <section className={styles.card}>
      <h2 className={styles.name}>{exercise.name}</h2>
      <ul className={styles.sets}>
        {exercise.sets.map((set, index) => (
          <li key={index} className={styles.set}>
            <span className={styles.label}>Set {index + 1}</span>
            <span className={styles.value}>
              {set.weight} kg × {set.reps}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
