import { LoaderCircle, Play, Radio, Square } from "lucide-react";
import { ErrorMessage } from "@/components/ErrorMessage/ErrorMessage";
import { IconButton } from "@/components/IconButton/IconButton";
import { useRadio } from "@/features/radio/hooks/useRadio";
import styles from "./RadioPlayer.module.css";

const STATUS_TEXT = {
  idle: "Tap to listen",
  loading: "Loading...",
  playing: "Playing live",
};

const BUTTON_ICONS = {
  idle: <Play size={20} fill="currentColor" />,
  loading: <LoaderCircle size={20} className={styles.spinner} />,
  playing: <Square size={16} fill="currentColor" />,
  error: <Play size={20} fill="currentColor" />,
};

const BUTTON_LABELS = {
  idle: "Play radio",
  loading: "Cancel loading",
  playing: "Stop radio",
  error: "Play radio",
};

export function RadioPlayer() {
  const { stationName, status, play, stop } = useRadio();
  const isOn = status === "loading" || status === "playing";

  function handleToggle() {
    if (isOn) {
      stop();
    } else {
      play();
    }
  }

  return (
    <section className={styles.bar} aria-label="Radio">
      <Radio
        size={22}
        className={status === "playing" ? styles.iconOn : styles.icon}
      />
      <div className={styles.text}>
        <p className={styles.station}>{stationName}</p>
        {status === "error" ? (
          <ErrorMessage role="alert">Can't connect. Try again.</ErrorMessage>
        ) : (
          <p className={styles.status} aria-live="polite">
            {STATUS_TEXT[status]}
          </p>
        )}
      </div>
      <IconButton aria-label={BUTTON_LABELS[status]} onClick={handleToggle}>
        {BUTTON_ICONS[status]}
      </IconButton>
    </section>
  );
}
