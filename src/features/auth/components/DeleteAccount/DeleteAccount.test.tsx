import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FirebaseError } from "firebase/app";
import { describe, expect, test, vi } from "vitest";
import { deleteAccount } from "@/features/auth/services/authService";
import { DeleteAccount } from "./DeleteAccount";

vi.mock("@/features/auth/services/authService", () => ({
  deleteAccount: vi.fn(),
}));

describe("DeleteAccount", () => {
  test("asks for the password before deleting", async () => {
    render(<DeleteAccount />);

    await userEvent.click(
      screen.getByRole("button", { name: "Delete account" }),
    );
    await userEvent.click(
      screen.getByRole("button", { name: "Delete account" }),
    );

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Enter your password",
    );
    expect(deleteAccount).not.toHaveBeenCalled();
  });

  test("shows a wrong password under the field", async () => {
    vi.mocked(deleteAccount).mockRejectedValue(
      new FirebaseError("auth/invalid-credential", "Invalid credential"),
    );
    render(<DeleteAccount />);

    await userEvent.click(
      screen.getByRole("button", { name: "Delete account" }),
    );
    await userEvent.type(screen.getByLabelText("Password"), "wrong");
    await userEvent.click(
      screen.getByRole("button", { name: "Delete account" }),
    );

    expect(deleteAccount).toHaveBeenCalledWith("wrong");
    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Incorrect password.",
    );
  });

  test("cancels back to the first view", async () => {
    render(<DeleteAccount />);

    await userEvent.click(
      screen.getByRole("button", { name: "Delete account" }),
    );
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));

    expect(screen.queryByLabelText("Password")).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Delete account" }),
    ).toBeInTheDocument();
  });
});
