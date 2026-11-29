import type { ComponentProps } from "react";
import styles from "./IconButton.module.css";

type IconButtonProps = Omit<ComponentProps<"button">, "className"> & {
  "aria-label": string;
  size?: "default" | "fill";
  radius?: "md" | "sm" | "none";
};

export function IconButton({
  type = "button",
  size = "default",
  radius = "md",
  ...props
}: IconButtonProps) {
  return (
    <button
      className={`${styles.button} ${styles[size]} ${styles[radius]}`}
      type={type}
      {...props}
    />
  );
}
