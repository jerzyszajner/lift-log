import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { RadioProvider } from "@/features/radio/components/RadioProvider/RadioProvider";
import { RadioPlayer } from "./RadioPlayer";

describe("RadioPlayer", () => {
  beforeEach(() => {
    vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
    vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
    vi.spyOn(HTMLMediaElement.prototype, "load").mockImplementation(() => {});
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  test("switches from play to stop when the stream starts", async () => {
    const { container } = render(
      <RadioProvider>
        <RadioPlayer />
      </RadioProvider>,
    );

    await userEvent.click(screen.getByRole("button", { name: "Play radio" }));

    expect(screen.getByText("Loading...")).toBeInTheDocument();

    const audio = container.querySelector("audio");
    if (!audio) {
      throw new Error("audio element not found");
    }
    fireEvent.playing(audio);

    expect(screen.getByText("Playing live")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Stop radio" }),
    ).toBeInTheDocument();
  });
});
