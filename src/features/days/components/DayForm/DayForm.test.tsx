import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test, vi } from "vitest";
import { DayForm } from "./DayForm";

describe("DayForm", () => {
  test("does not save a day without a name", async () => {
    const onSubmit = vi.fn();
    render(<DayForm onSubmit={onSubmit} />);

    await userEvent.click(screen.getByRole("button", { name: "Save day" }));

    expect(screen.getByText("Enter a day name")).toBeTruthy();
    expect(onSubmit).not.toHaveBeenCalled();
  });
});
