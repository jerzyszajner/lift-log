import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { EmptyState } from "./EmptyState";

describe("EmptyState", () => {
  test("shows the title, the description and the action", () => {
    render(
      <EmptyState
        icon={<svg />}
        title="No workouts yet"
        description="Finish a workout and it will show up here."
      >
        <button type="button">Add day</button>
      </EmptyState>,
    );

    expect(
      screen.getByRole("heading", { name: "No workouts yet" }),
    ).toBeTruthy();
    expect(
      screen.getByText("Finish a workout and it will show up here."),
    ).toBeTruthy();
    expect(screen.getByRole("button", { name: "Add day" })).toBeTruthy();
  });
});
