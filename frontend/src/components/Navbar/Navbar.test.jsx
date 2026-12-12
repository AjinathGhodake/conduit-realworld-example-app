import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import Navbar from "./Navbar";
import { useAuth } from "../../context/AuthContext";
import getUser from "../../services/getUser";

vi.mock("../../context/AuthContext", () => ({
  useAuth: vi.fn(),
}));

vi.mock("../../services/getUser", () => ({
  default: vi.fn(),
}));

const renderWithRouter = (ui) => render(<MemoryRouter>{ui}</MemoryRouter>);

describe("Navbar reading‑list display", () => {
  beforeEach(() => {
    // default mock for signed‑in user
    useAuth.mockReturnValue({
      isAuth: true,
      headers: { Authorization: "Token token" },
    });
    // mock user data with a reading‑list count of 3
    getUser.mockResolvedValue({ readingListCount: 3 });
  });

  it("shows 'Reading list (N)' for a signed‑in user", async () => {
    renderWithRouter(<Navbar />);

    // The component should eventually render the reading‑list link with the count.
    const link = await screen.findByRole("link", {
      name: /reading list \(3\)/i,
    });
    expect(link).toBeDefined();
  });

  it("does not show a reading‑list link for a signed‑out user", () => {
    useAuth.mockReturnValueOnce({
      isAuth: false,
      headers: {},
    });

    renderWithRouter(<Navbar />);

    const link = screen.queryByRole("link", {
      name: /reading list/i,
    });
    expect(link).toBeNull();
  });
});
