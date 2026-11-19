import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, test } from "vitest";
import { ExerciseCard } from "./ExerciseCard";
import type { WorkoutExercise } from "../../schemas/workoutSchemas";

const exercise: WorkoutExercise = {
  id: "1",
  name: "Bench press",
  sets: [{ reps: 10, weight: 50, done: false }],
};

function CardWithState() {
  const [current, setCurrent] = useState(exercise);
  return (
    <ExerciseCard
      number={1}
      exercise={current}
      onChange={setCurrent}
      onInsertBelow={() => {}}
    />
  );
}

describe("ExerciseCard", () => {
  test("shows the editor only while editing", async () => {
    render(<CardWithState />);
    const toggle = screen.getByRole("button", { name: "Edit exercise 1" });

    expect(toggle.getAttribute("aria-pressed")).toBe("false");
    expect(screen.getByText("50 kg × 10")).toBeTruthy();
    expect(screen.queryByRole("textbox")).toBeNull();

    await userEvent.click(toggle);

    expect(toggle.getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByRole("textbox", { name: "Exercise name" })).toBeTruthy();
    expect(screen.queryByRole("checkbox")).toBeNull();
  });

  test("starts in editing when defaultEditing is set", () => {
    render(
      <ExerciseCard
        number={1}
        exercise={exercise}
        onChange={() => {}}
        onInsertBelow={() => {}}
        defaultEditing
      />,
    );

    expect(screen.getByRole("textbox", { name: "Exercise name" })).toBeTruthy();
  });

  test("stays in editing while the name is empty", async () => {
    render(
      <ExerciseCard
        number={1}
        exercise={{ ...exercise, name: " " }}
        onChange={() => {}}
        onInsertBelow={() => {}}
        defaultEditing
      />,
    );
    const toggle = screen.getByRole("button", { name: "Edit exercise 1" });

    expect((toggle as HTMLButtonElement).disabled).toBe(true);
  });

  test("stays in editing after an error is fixed", () => {
    const { rerender } = render(
      <ExerciseCard
        number={1}
        exercise={exercise}
        onChange={() => {}}
        onInsertBelow={() => {}}
        nameError="Enter a name"
      />,
    );

    rerender(
      <ExerciseCard
        number={1}
        exercise={exercise}
        onChange={() => {}}
        onInsertBelow={() => {}}
      />,
    );

    expect(screen.getByRole("textbox", { name: "Exercise name" })).toBeTruthy();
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
