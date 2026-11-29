import { createContext } from "react";

export type RadioStatus = "idle" | "loading" | "playing" | "error";

export type RadioContextValue = {
  stationName: string;
  status: RadioStatus;
  play: () => void;
  stop: () => void;
};

export const RadioContext = createContext<RadioContextValue | null>(null);
