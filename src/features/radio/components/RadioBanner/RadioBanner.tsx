import { useState } from "react";
import { useMatch } from "react-router";
import { RadioPlayer } from "@/features/radio/components/RadioPlayer/RadioPlayer";
import { useRadio } from "@/features/radio/hooks/useRadio";
import styles from "./RadioBanner.module.css";

export function RadioBanner() {
  const { status } = useRadio();
  const isWorkout = useMatch("/workout/:dayId");
  const [wasShown, setWasShown] = useState(false);
  const isOn = status === "loading" || status === "playing";

  if (isOn && !wasShown) {
    setWasShown(true);
  }

  if (isWorkout || (!isOn && !wasShown)) {
    return null;
  }

  return (
    <div className={styles.banner}>
      <RadioPlayer />
    </div>
  );
}
