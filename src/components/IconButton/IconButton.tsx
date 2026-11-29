import type { ComponentProps } from "react";

type IconButtonProps = ComponentProps<"button"> & {
  "aria-label": string;
};

export function IconButton({ type = "button", ...props }: IconButtonProps) {
  return <button type={type} {...props} />;
}
