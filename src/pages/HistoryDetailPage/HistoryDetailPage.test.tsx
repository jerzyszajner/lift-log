import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router";
import { beforeEach, describe, expect, test, vi } from "vitest";
import { useLogs } from "../../features/history/hooks/useLogs";
import { HistoryDetailPage } from "./HistoryDetailPage";
import type { Log } from "../../features/workout/schemas/workoutSchemas";

vi.mock("../../features/history/hooks/useLogs");

const log: Log = {
  id: "abc",
  date: "2026-11-17",
  dayName: "Chest and biceps",
  exercises: [
    {
      name: "Bench press",
      sets: [
        { reps: 10, weight: 60 },
        { reps: 8, weight: 70 },
      ],
    },
  ],
};

function renderPage(logId: string) {
  render(
    <MemoryRouter initialEntries={[`/history/${logId}`]}>
      <Routes>
        <Route path="/history/:logId" element={<HistoryDetailPage />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe("HistoryDetailPage", () => {
  beforeEach(() => {
    vi.mocked(useLogs).mockReturnValue({
      logs: [log],
      isLoading: false,
      hasError: false,
    });
  });

  test("shows the day name and every set of the workout", () => {
    renderPage("abc");

    expect(
      screen.getByRole("heading", { level: 1, name: "Chest and biceps" }),
    ).toBeTruthy();
    expect(
      screen.getByRole("heading", { level: 2, name: "Bench press" }),
    ).toBeTruthy();
    expect(screen.getByText("60 kg × 10")).toBeTruthy();
    expect(screen.getByText("70 kg × 8")).toBeTruthy();
  });

  test("shows a message when the workout does not exist", () => {
    renderPage("missing");

    expect(
      screen.getByRole("heading", { level: 1, name: "Workout not found" }),
    ).toBeTruthy();
  });
});
