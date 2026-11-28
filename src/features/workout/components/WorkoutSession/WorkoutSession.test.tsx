import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { useAuth } from "../../../auth/hooks/useAuth";
import { updateExercises } from "../../../days/services/daysService";
import { finishWorkout } from "../../services/workoutService";
import { WorkoutSession } from "./WorkoutSession";
import type { User } from "firebase/auth";
import type { Day } from "../../../days/schemas/daysSchemas";

vi.mock("../../../auth/hooks/useAuth");
vi.mock("../../../days/services/daysService", () => ({
  updateExercises: vi.fn(),
}));
vi.mock("../../services/workoutService", () => ({ finishWorkout: vi.fn() }));

const day: Day = {
  id: "day1",
  name: "Chest",
  weekday: 1,
  exercises: [
    {
      name: "Bench press",
      sets: [
        { reps: 10, weight: 50 },
        { reps: 8, weight: 60 },
      ],
    },
  ],
};

const dayWithTwoExercises: Day = {
  ...day,
  exercises: [
    ...day.exercises,
    { name: "Squat", sets: [{ reps: 5, weight: 100 }] },
  ],
};

async function finishFirstSet() {
  render(
    <MemoryRouter>
      <WorkoutSession day={day} />
    </MemoryRouter>,
  );

  const toggle = screen.getByRole("button", { name: "Edit exercise 1" });
  await userEvent.click(toggle);
  await userEvent.type(
    screen.getByRole("textbox", { name: "Weight, set 1" }),
    "70",
  );
  await userEvent.click(toggle);
  await userEvent.click(screen.getByRole("checkbox", { name: "Done, set 1" }));
  await userEvent.click(screen.getByRole("button", { name: "Finish workout" }));
  await userEvent.click(screen.getByRole("button", { name: "Finish" }));
}

describe("WorkoutSession", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date(2026, 10, 18));
    vi.mocked(useAuth).mockReturnValue({
      user: { uid: "abc123" } as User,
      isLoading: false,
    });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  test("saves only done sets and updates the plan", async () => {
    vi.mocked(finishWorkout).mockResolvedValue(undefined);

    await finishFirstSet();

    expect(finishWorkout).toHaveBeenCalledWith(
      "abc123",
      "day1",
      {
        date: "2026-11-18",
        dayName: "Chest",
        exercises: [{ name: "Bench press", sets: [{ reps: 10, weight: 70 }] }],
      },
      [
        {
          name: "Bench press",
          sets: [
            { reps: 10, weight: 70 },
            { reps: 8, weight: 60 },
          ],
        },
      ],
    );
    expect(await screen.findByText("Workout finished")).toBeTruthy();
  });

  test("saves only the plan when no set is done", async () => {
    vi.mocked(updateExercises).mockResolvedValue(undefined);
    render(
      <MemoryRouter>
        <WorkoutSession day={day} />
      </MemoryRouter>,
    );

    await userEvent.click(screen.getByRole("button", { name: "Save plan" }));

    expect(updateExercises).toHaveBeenCalledWith(
      "abc123",
      "day1",
      day.exercises,
    );
    expect(finishWorkout).not.toHaveBeenCalled();
  });

  test("asks before leaving after a change", async () => {
    render(
      <MemoryRouter>
        <WorkoutSession day={day} />
      </MemoryRouter>,
    );

    await userEvent.click(
      screen.getByRole("button", { name: "Edit exercise 1" }),
    );
    await userEvent.click(screen.getByRole("button", { name: "Add set" }));
    await userEvent.click(screen.getByRole("link", { name: "Days" }));

    expect(screen.getByText("Leave without saving?")).toBeTruthy();
  });

  test("restores unsaved changes after a remount", async () => {
    const { unmount } = render(
      <MemoryRouter>
        <WorkoutSession day={day} />
      </MemoryRouter>,
    );
    await userEvent.click(
      screen.getByRole("checkbox", { name: "Done, set 1" }),
    );
    unmount();

    render(
      <MemoryRouter>
        <WorkoutSession day={day} />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole<HTMLInputElement>("checkbox", { name: "Done, set 1" })
        .checked,
    ).toBe(true);
  });

  test("opens a restored exercise with an invalid set in editing", () => {
    localStorage.setItem(
      "lift-log:draft:abc123:day1",
      JSON.stringify({
        date: "2026-11-18",
        exercises: [
          {
            id: "plan-0",
            name: "Bench press",
            sets: [{ reps: 10, weight: 50, done: true }],
          },
          {
            id: "plan-1",
            name: "Squat",
            sets: [{ reps: 0, weight: 100, done: false }],
          },
        ],
      }),
    );

    render(
      <MemoryRouter>
        <WorkoutSession day={dayWithTwoExercises} />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole<HTMLInputElement>("textbox", { name: "Exercise name" })
        .value,
    ).toBe("Squat");
  });

  test("forgets a restored draft after undoing the change", async () => {
    const { unmount } = render(
      <MemoryRouter>
        <WorkoutSession day={day} />
      </MemoryRouter>,
    );
    await userEvent.click(
      screen.getByRole("checkbox", { name: "Done, set 1" }),
    );
    unmount();

    render(
      <MemoryRouter>
        <WorkoutSession day={day} />
      </MemoryRouter>,
    );
    await userEvent.click(
      screen.getByRole("checkbox", { name: "Done, set 1" }),
    );

    expect(localStorage.length).toBe(0);
  });

  test("forgets unsaved changes after leaving", async () => {
    render(
      <MemoryRouter>
        <WorkoutSession day={day} />
      </MemoryRouter>,
    );
    await userEvent.click(
      screen.getByRole("checkbox", { name: "Done, set 1" }),
    );
    await userEvent.click(screen.getByRole("link", { name: "Days" }));
    await userEvent.click(screen.getByRole("button", { name: "Leave" }));

    expect(localStorage.length).toBe(0);
  });

  test("does not save an exercise without a name", async () => {
    render(
      <MemoryRouter>
        <WorkoutSession day={day} />
      </MemoryRouter>,
    );

    await userEvent.click(
      screen.getByRole("checkbox", { name: "Done, set 1" }),
    );
    await userEvent.click(
      screen.getByRole("button", { name: "Edit exercise 1" }),
    );
    await userEvent.click(
      screen.getByRole("button", { name: "Add exercise below" }),
    );
    await userEvent.click(
      screen.getByRole("button", { name: "Finish workout" }),
    );

    expect(screen.getByText("Enter an exercise name")).toBeTruthy();
    expect(finishWorkout).not.toHaveBeenCalled();
  });

  test("opens one exercise at a time", async () => {
    render(
      <MemoryRouter>
        <WorkoutSession day={dayWithTwoExercises} />
      </MemoryRouter>,
    );

    expect(screen.getAllByRole("checkbox")).toHaveLength(2);

    await userEvent.click(screen.getByRole("button", { name: "Squat" }));

    expect(screen.getAllByRole("checkbox")).toHaveLength(1);
  });

  test("does not leave an exercise without a name", async () => {
    render(
      <MemoryRouter>
        <WorkoutSession day={dayWithTwoExercises} />
      </MemoryRouter>,
    );

    await userEvent.click(
      screen.getByRole("button", { name: "Edit exercise 1" }),
    );
    await userEvent.clear(
      screen.getByRole("textbox", { name: "Exercise name" }),
    );
    await userEvent.click(screen.getByRole("button", { name: "Squat" }));

    expect(screen.getByText("Enter an exercise name")).toBeTruthy();
    expect(screen.getByRole("textbox", { name: "Exercise name" })).toBeTruthy();
  });

  test("keeps an exercise in editing while a set is invalid", async () => {
    render(
      <MemoryRouter>
        <WorkoutSession day={day} />
      </MemoryRouter>,
    );
    const toggle = screen.getByRole("button", { name: "Edit exercise 1" });

    await userEvent.click(toggle);
    await userEvent.clear(screen.getByRole("textbox", { name: "Reps, set 1" }));
    await userEvent.click(toggle);

    expect(screen.getByText("Reps must be at least 1")).toBeTruthy();
    expect(screen.getByRole("textbox", { name: "Reps, set 1" })).toBeTruthy();
  });

  test("shows an error when saving fails", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.mocked(finishWorkout).mockRejectedValue(new Error("offline"));

    await finishFirstSet();

    expect((await screen.findByRole("alert")).textContent).toBe(
      "Could not save the workout. Try again.",
    );
  });
});
