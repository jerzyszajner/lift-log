import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test, vi } from "vitest";
import { IconButton } from "./IconButton";

describe("IconButton", () => {
  test("is not a submit button by default", () => {
    render(<IconButton aria-label="Remove set" />);

    const button = screen.getByRole("button", { name: "Remove set" });

    expect(button.getAttribute("type")).toBe("button");
  });

  test("calls onClick when clicked", async () => {
    const onClick = vi.fn();
    render(<IconButton aria-label="Remove set" onClick={onClick} />);

    await userEvent.click(screen.getByRole("button", { name: "Remove set" }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
