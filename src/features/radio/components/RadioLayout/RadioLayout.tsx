import { Outlet, useLocation } from "react-router";
import { RadioBanner } from "@/features/radio/components/RadioBanner/RadioBanner";
import { RadioProvider } from "@/features/radio/components/RadioProvider/RadioProvider";

export function RadioLayout() {
  const { pathname } = useLocation();

  return (
    <RadioProvider>
      <RadioBanner key={pathname} />
      <Outlet />
    </RadioProvider>
  );
}
