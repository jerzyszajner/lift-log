import { useMatch } from "react-router";
import { RadioPlayer } from "@/features/radio/components/RadioPlayer/RadioPlayer";
import { useRadio } from "@/features/radio/hooks/useRadio";

export function RadioBanner() {
  const { status } = useRadio();
  const isWorkout = useMatch("/workout/:dayId");

  if (status === "idle" || isWorkout) {
    return null;
  }

  return <RadioPlayer />;
}
