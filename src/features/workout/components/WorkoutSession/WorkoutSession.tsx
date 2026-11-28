import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { BackLink } from "../../../../components/BackLink/BackLink";
import { Button } from "../../../../components/Button/Button";
import { ButtonLink } from "../../../../components/ButtonLink/ButtonLink";
import { ConfirmBar } from "../../../../components/ConfirmBar/ConfirmBar";
import { ErrorMessage } from "../../../../components/ErrorMessage/ErrorMessage";
import { ScreenHeader } from "../../../../components/ScreenHeader/ScreenHeader";
import { formatDate } from "../../../../utils/formatDate";
import { formatShortDate } from "../../../../utils/formatShortDate";
import { insertAt } from "../../../../utils/insertAt";
import { removeAt } from "../../../../utils/removeAt";
import { updateAt } from "../../../../utils/updateAt";
import { useAuth } from "../../../auth/hooks/useAuth";
import { updateExercises } from "../../../days/services/daysService";
import {
  clearDraft,
  loadDraft,
  saveDraft,
} from "../../services/draftStorage";
import { finishWorkout } from "../../services/workoutService";
import { createWorkout } from "../../utils/createWorkout";
import { createWorkoutExercise } from "../../utils/createWorkoutExercise";
import { formatSets } from "../../utils/formatSets";
import { getDoneExercises } from "../../utils/getDoneExercises";
import { getExerciseErrors } from "../../utils/getExerciseErrors";
import { getPlanExercises } from "../../utils/getPlanExercises";
import { hasExerciseErrors } from "../../utils/hasExerciseErrors";
import { ExerciseCard } from "../ExerciseCard/ExerciseCard";
import { WorkoutProgress } from "../WorkoutProgress/WorkoutProgress";
import type { MouseEvent } from "react";
import type { Day } from "../../../days/schemas/daysSchemas";
import type { WorkoutExercise } from "../../schemas/workoutSchemas";
import styles from "./WorkoutSession.module.css";

type WorkoutStep =
  | "working"
  | "confirming"
  | "leaving"
  | "saving"
  | "finished";

type WorkoutSessionProps = {
  day: Day;
};

export function WorkoutSession({ day }: WorkoutSessionProps) {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [date] = useState(() => new Date());
  const today = formatDate(date);
  const [initialExercises] = useState(() => createWorkout(day.exercises));
  const [exercises, setExercises] = useState(() => {
    const draft = user ? loadDraft(user.uid, day.id, today) : null;
    return draft ?? initialExercises;
  });
  const [step, setStep] = useState<WorkoutStep>("working");
  const [error, setError] = useState("");
  const [showErrors, setShowErrors] = useState(false);
  const emptyExercise = exercises.find((exercise) => exercise.name === "");
  const [openId, setOpenId] = useState<string | null>(
    (emptyExercise ?? exercises[0])?.id ?? null,
  );
  const [isEditing, setIsEditing] = useState(Boolean(emptyExercise));

  function changeExercises(
    change: (current: WorkoutExercise[]) => WorkoutExercise[],
  ) {
    if (step === "saving") return;
    setStep("working");
    setError("");
    setExercises(change);
  }

  function updateExercise(index: number, updated: WorkoutExercise) {
    changeExercises((current) => updateAt(current, index, updated));
  }

  function isOpenCardInvalid() {
    const openExercise = exercises.find((exercise) => exercise.id === openId);
    return openExercise !== undefined && hasExerciseErrors(openExercise);
  }

  function openCard(id: string, editing: boolean) {
    if (id !== openId && isOpenCardInvalid()) {
      setShowErrors(true);
      return;
    }
    setOpenId(id);
    setIsEditing(editing);
  }

  function handleToggle(id: string) {
    if (id === openId) {
      setOpenId(null);
      return;
    }
    openCard(id, false);
  }

  function handleEdit(id: string) {
    if (id === openId && isEditing) {
      if (isOpenCardInvalid()) {
        setShowErrors(true);
        return;
      }
      setIsEditing(false);
      return;
    }
    openCard(id, true);
  }

  function handleInsertBelow(index: number) {
    if (step === "saving") return;
    if (isOpenCardInvalid()) {
      setShowErrors(true);
      return;
    }
    const created = createWorkoutExercise();
    changeExercises((current) => insertAt(current, index + 1, created));
    setOpenId(created.id);
    setIsEditing(true);
  }

  function handleRemove(index: number) {
    if (step === "saving") return;
    changeExercises((current) => removeAt(current, index));
    setOpenId(null);
    setIsEditing(false);
  }

  const canRemoveExercise = exercises.length > 1;
  const allSets = exercises.flatMap((exercise) => exercise.sets);
  const doneCount = allSets.filter((set) => set.done).length;
  const isDirty = JSON.stringify(exercises) !== JSON.stringify(initialExercises);
  const exerciseErrors = showErrors ? getExerciseErrors(exercises) : null;

  useEffect(() => {
    if (!user) return;
    if (isDirty) {
      saveDraft(user.uid, day.id, today, exercises);
    } else {
      clearDraft(user.uid, day.id);
    }
  }, [user, day.id, today, exercises, isDirty]);

  async function saveWorkout() {
    setStep("saving");
    setError("");
    try {
      if (!user) {
        throw new Error("Cannot save a workout without a signed in user");
      }
      await finishWorkout(
        user.uid,
        day.id,
        {
          date: today,
          dayName: day.name,
          exercises: getDoneExercises(exercises),
        },
        getPlanExercises(exercises),
      );
      clearDraft(user.uid, day.id);
      setStep("finished");
    } catch (err) {
      console.error(err);
      setError("Could not save the workout. Try again.");
      setStep("working");
    }
  }

  async function savePlan() {
    setStep("saving");
    setError("");
    try {
      if (!user) {
        throw new Error("Cannot save a plan without a signed in user");
      }
      await updateExercises(user.uid, day.id, getPlanExercises(exercises));
      clearDraft(user.uid, day.id);
      navigate("/");
    } catch (err) {
      console.error(err);
      setError("Could not save the plan. Try again.");
      setStep("working");
    }
  }

  function handleSave() {
    const invalidExercise = exercises.find(hasExerciseErrors);
    if (invalidExercise) {
      setShowErrors(true);
      setOpenId(invalidExercise.id);
      setIsEditing(true);
      return;
    }
    if (doneCount === 0) {
      savePlan();
      return;
    }
    if (doneCount < allSets.length) {
      setStep("confirming");
      return;
    }
    saveWorkout();
  }

  function handleBack(event: MouseEvent<HTMLAnchorElement>) {
    if (!isDirty || step === "saving") return;
    event.preventDefault();
    setStep("leaving");
  }

  function handleLeave() {
    if (user) clearDraft(user.uid, day.id);
    navigate("/");
  }

  if (step === "finished") {
    return (
      <main className={styles.page}>
        <div className={styles.summary}>
          <h1 className={styles.title}>Workout finished</h1>
          <p className={styles.message}>{formatSets(doneCount)} done</p>
        </div>
        <div className={styles.actions}>
          <ButtonLink to="/history">View in History</ButtonLink>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <div className={styles.top}>
        <ScreenHeader
          title={day.name}
          back={<BackLink to="/" label="Days" onClick={handleBack} />}
        >
          <p className={styles.date}>{formatShortDate(date)}</p>
        </ScreenHeader>
        <WorkoutProgress done={doneCount} total={allSets.length} />
      </div>
      <div className={styles.content}>
        {exercises.map((exercise, index) => (
          <ExerciseCard
            key={exercise.id}
            number={index + 1}
            exercise={exercise}
            isOpen={exercise.id === openId}
            isEditing={isEditing && exercise.id === openId}
            onToggle={() => handleToggle(exercise.id)}
            onEdit={() => handleEdit(exercise.id)}
            onChange={(updated) => updateExercise(index, updated)}
            onInsertBelow={() => handleInsertBelow(index)}
            onRemove={canRemoveExercise ? () => handleRemove(index) : undefined}
            nameError={exerciseErrors?.[index].name}
            setErrors={exerciseErrors?.[index].sets}
          />
        ))}
      </div>
      <div className={styles.actions}>
        {(step === "working" || step === "saving") && (
          <>
            {error && <ErrorMessage role="alert">{error}</ErrorMessage>}
            <Button disabled={step === "saving"} onClick={handleSave}>
              {doneCount === 0 ? "Save plan" : "Finish workout"}
            </Button>
          </>
        )}
        {step === "confirming" && (
          <ConfirmBar
            message={`${formatSets(allSets.length - doneCount)} not done. Finish anyway?`}
            cancelLabel="Back"
            confirmLabel="Finish"
            onCancel={() => setStep("working")}
            onConfirm={saveWorkout}
          />
        )}
        {step === "leaving" && (
          <ConfirmBar
            message="Leave without saving?"
            cancelLabel="Stay"
            confirmLabel="Leave"
            onCancel={() => setStep("working")}
            onConfirm={handleLeave}
          />
        )}
      </div>
    </main>
  );
}
