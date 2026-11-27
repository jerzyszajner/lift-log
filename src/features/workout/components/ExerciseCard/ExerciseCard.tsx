import {
  Check,
  ChevronDown,
  ChevronUp,
  Pencil,
  Plus,
  Trash,
} from "lucide-react";
import { Button } from "../../../../components/Button/Button";
import { Field } from "../../../../components/Field/Field";
import { Input } from "../../../../components/Input/Input";
import { SetRow } from "../../../../components/SetRow/SetRow";
import { SetRowLabels } from "../../../../components/SetRowLabels/SetRowLabels";
import { removeAt } from "../../../../utils/removeAt";
import { updateAt } from "../../../../utils/updateAt";
import { defaultSet } from "../../../days/schemas/daysSchemas";
import { formatSets } from "../../utils/formatSets";
import type { WorkoutExercise, WorkoutSet } from "../../schemas/workoutSchemas";
import styles from "./ExerciseCard.module.css";

type ExerciseCardProps = {
  number: number;
  exercise: WorkoutExercise;
  isOpen: boolean;
  isEditing: boolean;
  onToggle: () => void;
  onEdit: () => void;
  onChange: (exercise: WorkoutExercise) => void;
  onInsertBelow: () => void;
  onRemove?: () => void;
  nameError?: string;
  setErrors?: (string | undefined)[];
};

export function ExerciseCard({
  number,
  exercise,
  isOpen,
  isEditing,
  onToggle,
  onEdit,
  onChange,
  onInsertBelow,
  onRemove,
  nameError,
  setErrors,
}: ExerciseCardProps) {
  const { name, sets } = exercise;
  const doneCount = sets.filter((set) => set.done).length;
  const hasErrors = Boolean(nameError) || Boolean(setErrors?.some(Boolean));
  const canClose = name.trim() !== "" && !hasErrors;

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
        {isEditing ? (
          <span className={styles.title} aria-hidden="true">
            Exercise name
          </span>
        ) : (
          <h2 className={styles.heading}>
            <button
              className={styles.toggle}
              type="button"
              aria-expanded={isOpen}
              onClick={onToggle}
            >
              {isOpen ? <ChevronUp /> : <ChevronDown />}
              <span>
                <span className={styles.title}>{name}</span>
                {doneCount > 0 && (
                  <span className={styles.progress}>
                    {`${doneCount} of ${formatSets(sets.length)}`}
                  </span>
                )}
              </span>
            </button>
          </h2>
        )}
        <button
          className={styles.iconButton}
          type="button"
          aria-label={`Edit exercise ${number}`}
          aria-pressed={isEditing}
          disabled={isEditing && !canClose}
          onClick={onEdit}
        >
          {isEditing ? <Check /> : <Pencil />}
        </button>
      </div>
      {isOpen && (
        <>
          {isEditing && (
            <Field label="Exercise name" hideLabel error={nameError}>
              {(controlProps) => (
                <Input
                  {...controlProps}
                  type="text"
                  value={name}
                  onChange={(e) => handleNameChange(e.target.value)}
                />
              )}
            </Field>
          )}
          {isEditing && <SetRowLabels />}
          <div
            className={
              isEditing ? styles.sets : `${styles.sets} ${styles.indented}`
            }
          >
            {sets.map((set, index) => (
              <SetRow
                key={index}
                setNumber={index + 1}
                reps={set.reps}
                weight={set.weight}
                done={set.done}
                locked={!isEditing || set.done}
                error={isEditing ? setErrors?.[index] : undefined}
                onRepsChange={(reps) => handleSetChange(index, { reps })}
                onWeightChange={(weight) => handleSetChange(index, { weight })}
                onDoneChange={
                  isEditing
                    ? undefined
                    : (done) => handleSetChange(index, { done })
                }
                onRemove={
                  isEditing && sets.length > 1
                    ? () => handleRemoveSet(index)
                    : undefined
                }
              />
            ))}
          </div>
          {isEditing && (
            <>
              <Button variant="addNeutral" onClick={handleAddSet}>
                <Plus />
                Add set
              </Button>
              <Button variant="addNeutral" onClick={onInsertBelow}>
                <Plus />
                Add exercise below
              </Button>
              {onRemove && (
                <Button variant="dangerSecondary" onClick={onRemove}>
                  <Trash />
                  Remove exercise
                </Button>
              )}
            </>
          )}
        </>
      )}
    </div>
  );
}
