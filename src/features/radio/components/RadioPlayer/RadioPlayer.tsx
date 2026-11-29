import { LoaderCircle, Play, Radio, Square } from "lucide-react";
import { ErrorMessage } from "@/components/ErrorMessage/ErrorMessage";
import { IconButton } from "@/components/IconButton/IconButton";
import { useRadio } from "@/features/radio/hooks/useRadio";

const STATUS_TEXT = {
  idle: "Tap to listen",
  loading: "Loading...",
  playing: "Playing live",
};

const BUTTON_ICONS = {
  idle: Play,
  loading: LoaderCircle,
  playing: Square,
  error: Play,
};

export function RadioPlayer() {
  const { status, play, stop } = useRadio();
  const isOn = status === "loading" || status === "playing";
  const ButtonIcon = BUTTON_ICONS[status];

  function handleToggle() {
    if (isOn) {
      stop();
    } else {
      play();
    }
  }

  return (
    <section>
      <Radio />
      <div>
        <p>Ibiza Global Radio</p>
        {status === "error" ? (
          <ErrorMessage>Can't connect. Try again.</ErrorMessage>
        ) : (
          <p>{STATUS_TEXT[status]}</p>
        )}
      </div>
      <IconButton
        aria-label={isOn ? "Stop radio" : "Play radio"}
        onClick={handleToggle}
      >
        <ButtonIcon />
      </IconButton>
    </section>
  );
}
