import { Link } from "react-router";
import { CalendarPlus, Pencil, Play, Plus } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink/ButtonLink";
import { ErrorMessage } from "@/components/ErrorMessage/ErrorMessage";
import { ScreenHeader } from "@/components/ScreenHeader/ScreenHeader";
import { useDays } from "@/features/days/hooks/useDays";
import { getWeekdayLabel } from "@/features/days/utils/getWeekdayLabel";
import styles from "./DaysPage.module.css";

export function DaysPage() {
  const { days, isLoading, hasError } = useDays();

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (hasError) {
    return <ErrorMessage>Could not load your days.</ErrorMessage>;
  }

  return (
    <div className={styles.page}>
      <ScreenHeader title="Workout days">
        {days.length > 0 && (
          <Link className={styles.addLink} to="/days/new">
            <Plus size={18} />
            Add day
          </Link>
        )}
      </ScreenHeader>
      {days.length === 0 && (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>
            <CalendarPlus size={28} />
          </div>
          <h2 className={styles.emptyTitle}>Plan your first workout day</h2>
          <p>
            Group exercises into a day, like Push or Legs, then tick off sets
            while you train.
          </p>
          <ButtonLink to="/days/new">
            <Plus size={18} />
            Add day
          </ButtonLink>
        </div>
      )}
      <ul className={styles.list}>
        {days.map((day) => (
          <li key={day.id} className={styles.item}>
            <div className={styles.info}>
              <p className={styles.weekday}>{getWeekdayLabel(day.weekday)}</p>
              <p className={styles.name}>{day.name}</p>
              <p className={styles.meta}>
                {day.exercises.length}{" "}
                {day.exercises.length === 1 ? "exercise" : "exercises"}
              </p>
            </div>
            <div className={styles.actions}>
              <Link
                className={styles.editLink}
                to={`/days/${day.id}`}
                aria-label={`Edit ${day.name}`}
              >
                <Pencil size={20} />
              </Link>
              <ButtonLink
                variant="secondary"
                size="small"
                to={`/workout/${day.id}`}
                aria-label={`Start ${day.name}`}
              >
                <Play size={16} fill="currentColor" />
                Start
              </ButtonLink>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
