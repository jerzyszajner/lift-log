import { MemoryRouter } from "react-router";
import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { RadioContext } from "@/features/radio/context/RadioContext";
import { RadioBanner } from "./RadioBanner";
import type { RadioStatus } from "@/features/radio/context/RadioContext";

function BannerOnHistory({ status }: { status: RadioStatus }) {
  return (
    <MemoryRouter initialEntries={["/history"]}>
      <RadioContext.Provider
        value={{
          stationName: "Test FM",
          status,
          play: () => {},
          stop: () => {},
        }}
      >
        <RadioBanner />
      </RadioContext.Provider>
    </MemoryRouter>
  );
}

describe("RadioBanner", () => {
  test("hides an old error on a new screen", () => {
    render(<BannerOnHistory status="error" />);

    expect(screen.queryByRole("region", { name: "Radio" })).toBeNull();
  });

  test("keeps the error on the screen where it happened", () => {
    const { rerender } = render(<BannerOnHistory status="loading" />);
    rerender(<BannerOnHistory status="error" />);

    expect(screen.getByText("Can't connect. Try again.")).toBeInTheDocument();
  });
});
