import { Check, Pencil, Plus, Trash } from "lucide-react";
import { useState } from "react";
import { Button } from "../../../../components/Button/Button";
import { Field } from "../../../../components/Field/Field";
import { Input } from "../../../../components/Input/Input";
import { SetRow } from "../../../../components/SetRow/SetRow";
import { SetRowLabels } from "../../../../components/SetRowLabels/SetRowLabels";
import { removeAt } from "../../../../utils/removeAt";
import { updateAt } from "../../../../utils/updateAt";
import { defaultSet } from "../../../days/schemas/daysSchemas";
import type { WorkoutExercise, WorkoutSet } from "../../schemas/workoutSchemas";
import styles from "./ExerciseCard.module.css";

type ExerciseCardProps = {
  number: number;
  exercise: WorkoutExercise;
  onChange: (exercise: WorkoutExercise) => void;
  onInsertBelow: () => void;
  onRemove?: () => void;
  defaultEditing?: boolean;
  nameError?: string;
  setErrors?: (string | undefined)[];
};

export function ExerciseCard({
  number,
  exercise,
  onChange,
  onInsertBelow,
  onRemove,
  defaultEditing = false,
  nameError,
  setErrors,
}: ExerciseCardProps) {
  const [isEditing, setIsEditing] = useState(defaultEditing);
  const { name, sets } = exercise;
  const hasErrors = Boolean(nameError) || Boolean(setErrors?.some(Boolean));
  const showEditor = isEditing || hasErrors;

  function handleNameChange(nextName: string) {
    onChange({ ...exercise, name: nextName });
  }

  function handleSetChange(index: number, changes: Partial<WorkoutSet>) {
    onChange({ ...exercise, sets: updateAt(sets, index, changes) });
  }

  function handleAddSet() {
    const lastSet = sets.at(-1) ?? defaultSet;
    const newSet = { reps: lastSet.reps, weight: lastSet.weight, done: false };
    onChange({ ...exercise, sets: [...sets, newSet] });
  }

  function handleRemoveSet(index: number) {
    onChange({ ...exercise, sets: removeAt(sets, index) });
  }

  return (
    <div className={styles.card} role="group" aria-label={`Exercise ${number}`}>
      <div className={styles.header}>
        {showEditor ? (
          <Field label="Exercise name" error={nameError}>
            {(controlProps) => (
              <Input
                {...controlProps}
                type="text"
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
              />
            )}
          </Field>
        ) : (
          <h2 className={styles.title}>{name}</h2>
        )}
        {showEditor && onRemove && (
          <button
            className={styles.iconButton}
            type="button"
            aria-label={`Remove exercise ${number}`}
            onClick={onRemove}
          >
            <Trash />
          </button>
        )}
        <button
          className={styles.iconButton}
          type="button"
          aria-label={`Edit exercise ${number}`}
          aria-pressed={showEditor}
          onClick={() => setIsEditing(!showEditor)}
        >
          {showEditor ? <Check /> : <Pencil />}
        </button>
      </div>
      {showEditor && <SetRowLabels />}
      {sets.map((set, index) => (
        <SetRow
          key={index}
          setNumber={index + 1}
          reps={set.reps}
          weight={set.weight}
          done={!showEditor && set.done}
          locked={!showEditor}
          error={showEditor ? setErrors?.[index] : undefined}
          onRepsChange={(reps) => handleSetChange(index, { reps })}
          onWeightChange={(weight) => handleSetChange(index, { weight })}
          onDoneChange={
            showEditor ? undefined : (done) => handleSetChange(index, { done })
          }
          onRemove={
            showEditor && sets.length > 1
              ? () => handleRemoveSet(index)
              : undefined
          }
        />
      ))}
      {showEditor && (
        <>
          <Button variant="addNeutral" onClick={handleAddSet}>
            <Plus />
            Add set
          </Button>
          <Button variant="addNeutral" onClick={onInsertBelow}>
            <Plus />
            Add exercise below
          </Button>
        </>
      )}
    </div>
  );
}
