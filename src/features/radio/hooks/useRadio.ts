import { useContext } from "react";
import { RadioContext } from "@/features/radio/context/RadioContext";

export function useRadio() {
  const context = useContext(RadioContext);
  if (!context) {
    throw new Error("useRadio must be used within a RadioProvider");
  }
  return context;
}
