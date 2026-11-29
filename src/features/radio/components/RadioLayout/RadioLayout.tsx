import { Outlet } from "react-router";
import { RadioBanner } from "@/features/radio/components/RadioBanner/RadioBanner";
import { RadioProvider } from "@/features/radio/components/RadioProvider/RadioProvider";

export function RadioLayout() {
  return (
    <RadioProvider>
      <RadioBanner />
      <Outlet />
    </RadioProvider>
  );
}
