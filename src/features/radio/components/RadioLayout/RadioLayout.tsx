import { Outlet, useLocation } from "react-router";
import { RadioBanner } from "@/features/radio/components/RadioBanner/RadioBanner";
import { RadioProvider } from "@/features/radio/components/RadioProvider/RadioProvider";
import styles from "./RadioLayout.module.css";

export function RadioLayout() {
  const { pathname } = useLocation();

  return (
    <RadioProvider>
      <div className={styles.layout}>
        <RadioBanner key={pathname} />
        <Outlet />
      </div>
    </RadioProvider>
  );
}
