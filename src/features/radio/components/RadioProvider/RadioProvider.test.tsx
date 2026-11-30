import { useContext } from "react";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { RadioContext } from "@/features/radio/context/RadioContext";
import { RadioProvider } from "./RadioProvider";

function RadioConsumer() {
  const radio = useContext(RadioContext);

  return (
    <>
      <p>{radio?.status}</p>
      <button onClick={radio?.play}>Play</button>
      <button onClick={radio?.stop}>Stop</button>
    </>
  );
}

function renderRadio() {
  const { container } = render(
    <RadioProvider>
      <RadioConsumer />
    </RadioProvider>,
  );
  const audio = container.querySelector("audio");
  if (!audio) {
    throw new Error("audio element not found");
  }
  return audio;
}

describe("RadioProvider", () => {
  beforeEach(() => {
    vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
    vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
    vi.spyOn(HTMLMediaElement.prototype, "load").mockImplementation(() => {});
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    vi.useRealTimers();
    vi.unstubAllGlobals();
    Reflect.deleteProperty(navigator, "mediaSession");
  });

  test("sets the stream only after play", async () => {
    const audio = renderRadio();

    expect(audio.getAttribute("src")).toBeNull();

    await userEvent.click(screen.getByRole("button", { name: "Play" }));

    expect(audio.getAttribute("src")).toContain("ibizaglobalradio");
    expect(screen.getByText("loading")).toBeInTheDocument();
  });

  test("shows an error when the stream fails", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const audio = renderRadio();

    await userEvent.click(screen.getByRole("button", { name: "Play" }));
    fireEvent.error(audio);

    expect(screen.getByText("error")).toBeInTheDocument();
  });

  test("keeps the error when a pause follows it", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const audio = renderRadio();

    await userEvent.click(screen.getByRole("button", { name: "Play" }));
    fireEvent.error(audio);
    fireEvent.pause(audio);

    expect(audio.getAttribute("src")).toBeNull();
    expect(screen.getByText("error")).toBeInTheDocument();
  });

  test("shows an error when the station ends the stream", async () => {
    const audio = renderRadio();

    await userEvent.click(screen.getByRole("button", { name: "Play" }));
    fireEvent.playing(audio);
    fireEvent.ended(audio);
    fireEvent.pause(audio);

    expect(audio.getAttribute("src")).toBeNull();
    expect(screen.getByText("error")).toBeInTheDocument();
  });

  test("shows an error when loading takes too long", () => {
    vi.useFakeTimers();
    const audio = renderRadio();

    fireEvent.click(screen.getByRole("button", { name: "Play" }));
    act(() => {
      vi.advanceTimersByTime(10_000);
    });

    expect(audio.getAttribute("src")).toBeNull();
    expect(screen.getByText("error")).toBeInTheDocument();
  });

  test("keeps the stream when it stalls after playing", () => {
    vi.useFakeTimers();
    const audio = renderRadio();

    fireEvent.click(screen.getByRole("button", { name: "Play" }));
    fireEvent.playing(audio);
    fireEvent.waiting(audio);
    act(() => {
      vi.advanceTimersByTime(10_000);
    });

    expect(audio.getAttribute("src")).toContain("ibizaglobalradio");
    expect(screen.getByText("loading")).toBeInTheDocument();
  });

  test("resets after a pause from outside the app", async () => {
    const audio = renderRadio();

    await userEvent.click(screen.getByRole("button", { name: "Play" }));
    fireEvent.playing(audio);
    fireEvent.pause(audio);

    expect(audio.getAttribute("src")).toBeNull();
    expect(screen.getByText("idle")).toBeInTheDocument();
  });

  test("plays from the lock screen", () => {
    const setActionHandler = vi.fn();
    Object.defineProperty(navigator, "mediaSession", {
      value: { metadata: null, setActionHandler },
      configurable: true,
    });
    vi.stubGlobal(
      "MediaMetadata",
      class {
        constructor(init: MediaMetadataInit) {
          Object.assign(this, init);
        }
      },
    );
    const audio = renderRadio();

    const playHandler = setActionHandler.mock.calls.find(
      ([action]) => action === "play",
    )?.[1];
    act(() => {
      playHandler({ action: "play" });
    });

    expect(audio.getAttribute("src")).toContain("ibizaglobalradio");
    expect(screen.getByText("loading")).toBeInTheDocument();
  });

  test("ignores an error after stop", async () => {
    const audio = renderRadio();

    await userEvent.click(screen.getByRole("button", { name: "Play" }));
    await userEvent.click(screen.getByRole("button", { name: "Stop" }));
    fireEvent.error(audio);

    expect(audio.getAttribute("src")).toBeNull();
    expect(screen.getByText("idle")).toBeInTheDocument();
  });
});
