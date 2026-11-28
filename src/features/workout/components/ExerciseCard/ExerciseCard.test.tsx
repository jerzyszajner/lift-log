import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, test, vi } from "vitest";
import { ExerciseCard } from "./ExerciseCard";
import type { WorkoutExercise } from "@/features/workout/schemas/workoutSchemas";

const exercise: WorkoutExercise = {
  id: "1",
  name: "Bench press",
  sets: [{ reps: 10, weight: 50, done: false }],
};

const baseProps = {
  number: 1,
  exercise,
  isOpen: true,
  isEditing: false,
  onToggle: () => {},
  onEdit: () => {},
  onChange: () => {},
  onInsertBelow: () => {},
};

function CardWithState() {
  const [current, setCurrent] = useState(exercise);
  const [isEditing, setIsEditing] = useState(false);
  return (
    <ExerciseCard
      {...baseProps}
      exercise={current}
      isEditing={isEditing}
      onEdit={() => setIsEditing(!isEditing)}
      onChange={setCurrent}
    />
  );
}

describe("ExerciseCard", () => {
  test("shows the editor only while editing", () => {
    const { rerender } = render(<ExerciseCard {...baseProps} />);

    expect(screen.getByText("50 kg × 10")).toBeTruthy();
    expect(screen.queryByRole("textbox")).toBeNull();

    rerender(<ExerciseCard {...baseProps} isEditing />);

    expect(screen.getByRole("textbox", { name: "Exercise name" })).toBeTruthy();
  });

  test("hides the sets while closed", () => {
    render(<ExerciseCard {...baseProps} isOpen={false} />);

    const toggle = screen.getByRole("button", { name: "Bench press" });
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByText("50 kg × 10")).toBeNull();
  });

  test("shows the progress once a set is done", () => {
    const done = { ...exercise, sets: [{ reps: 10, weight: 50, done: true }] };

    render(<ExerciseCard {...baseProps} isOpen={false} exercise={done} />);

    expect(screen.getByText("1 of 1 set")).toBeTruthy();
  });

  test("reports the toggle and the edit button", async () => {
    const onToggle = vi.fn();
    const onEdit = vi.fn();
    render(
      <ExerciseCard
        {...baseProps}
        isOpen={false}
        onToggle={onToggle}
        onEdit={onEdit}
      />,
    );

    await userEvent.click(screen.getByRole("button", { name: "Bench press" }));
    await userEvent.click(
      screen.getByRole("button", { name: "Edit exercise 1" }),
    );

    expect(onToggle).toHaveBeenCalledTimes(1);
    expect(onEdit).toHaveBeenCalledTimes(1);
  });

  test("disables finishing the edit while the name is empty", () => {
    render(
      <ExerciseCard
        {...baseProps}
        exercise={{ ...exercise, name: " " }}
        isEditing
      />,
    );
    const button = screen.getByRole("button", { name: "Edit exercise 1" });

    expect((button as HTMLButtonElement).disabled).toBe(true);
  });

  test("keeps a done set locked while editing", async () => {
    render(<CardWithState />);

    await userEvent.click(
      screen.getByRole("checkbox", { name: "Done, set 1" }),
    );
    await userEvent.click(
      screen.getByRole("button", { name: "Edit exercise 1" }),
    );

    expect(screen.queryByRole("textbox", { name: "Weight, set 1" })).toBeNull();
    expect(screen.getByText("50 kg × 10")).toBeTruthy();
  });

  test("names the card group by its number", () => {
    render(<CardWithState />);

    expect(screen.getByRole("group", { name: "Exercise 1" })).toBeTruthy();
  });

  test("keeps a done set done after editing", async () => {
    render(<CardWithState />);
    const toggle = screen.getByRole("button", { name: "Edit exercise 1" });

    await userEvent.click(
      screen.getByRole("checkbox", { name: "Done, set 1" }),
    );
    await userEvent.click(toggle);
    await userEvent.click(screen.getByRole("button", { name: "Add set" }));
    await userEvent.click(toggle);

    const done = screen.getByRole("checkbox", { name: "Done, set 1" });
    const added = screen.getByRole("checkbox", { name: "Done, set 2" });
    expect((done as HTMLInputElement).checked).toBe(true);
    expect((added as HTMLInputElement).checked).toBe(false);
  });
});
