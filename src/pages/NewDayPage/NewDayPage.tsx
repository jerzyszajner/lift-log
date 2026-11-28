import { useNavigate } from "react-router";
import { BackLink } from "../../components/BackLink/BackLink";
import { ScreenHeader } from "../../components/ScreenHeader/ScreenHeader";
import { useAuth } from "../../features/auth/hooks/useAuth";
import { DayForm } from "../../features/days/components/DayForm/DayForm";
import { addDay } from "../../features/days/services/daysService";
import type { DayFormValues } from "../../features/days/schemas/daysSchemas";
import styles from "./NewDayPage.module.css";

export function NewDayPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(values: DayFormValues) {
    if (!user) {
      throw new Error("Cannot add a day without a signed in user");
    }
    const dayRef = await addDay(user.uid, values);
    navigate(`/workout/${dayRef.id}`);
  }

  return (
    <div className={styles.page}>
      <div className={styles.top}>
        <ScreenHeader title="Add day" back={<BackLink to="/" label="Days" />} />
      </div>
      <DayForm onSubmit={handleSubmit} />
    </div>
  );
}
