import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test, vi } from "vitest";
import { DayForm } from "./DayForm";

describe("DayForm", () => {
  test("disables Save day without changes", () => {
    render(
      <DayForm
        onSubmit={vi.fn()}
        defaultValues={{ name: "Legs", weekday: 2 }}
      />,
    );

    expect(
      screen.getByRole<HTMLButtonElement>("button", { name: "Save day" })
        .disabled,
    ).toBe(true);
  });

  test("does not save a day with a blank name", async () => {
    const onSubmit = vi.fn();
    render(<DayForm onSubmit={onSubmit} />);

    await userEvent.type(screen.getByLabelText("Day name"), "   ");
    await userEvent.click(screen.getByRole("button", { name: "Save day" }));

    expect(screen.getByText("Enter a day name")).toBeTruthy();
    expect(onSubmit).not.toHaveBeenCalled();
  });
});
