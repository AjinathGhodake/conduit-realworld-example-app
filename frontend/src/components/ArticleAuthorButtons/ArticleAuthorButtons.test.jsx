import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import ArticleAuthorButtons from "./ArticleAuthorButtons";
import { useAuth } from "../../context/AuthContext";
import toggleSave from "../../services/toggleSave";

vi.mock("../../context/AuthContext", () => ({
  useAuth: vi.fn(),
}));

vi.mock("../../services/toggleSave", () => ({
  default: vi.fn(),
}));

const renderWithRouter = (ui) => render(<MemoryRouter>{ui}</MemoryRouter>);

describe("ArticleAuthorButtons", () => {
  beforeEach(() => {
    useAuth.mockReturnValue({
      headers: { Authorization: "Token token" },
      isAuth: true,
    });
    toggleSave.mockResolvedValue({ saved: true });
  });

  it("shows 'Save for later' when the article is not saved", () => {
    renderWithRouter(<ArticleAuthorButtons slug="test-article" saved={false} />);

    expect(
      screen.getByRole("button", { name: /save for later/i })
    ).toBeDefined();
  });

  it("shows 'Saved' when the article is already saved", () => {
    renderWithRouter(<ArticleAuthorButtons slug="test-article" saved={true} />);

    expect(screen.getByRole("button", { name: /saved/i })).toBeDefined();
  });

  it("calls toggleSave and updates the button label on success", async () => {
    renderWithRouter(<ArticleAuthorButtons slug="test-article" saved={false} />);

    const button = screen.getByRole("button", { name: /save for later/i });
    fireEvent.click(button);

    await waitFor(() =>
      expect(toggleSave).toHaveBeenCalledWith({
        headers: expect.any(Object),
        slug: "test-article",
      })
    );

    expect(screen.getByRole("button", { name: /saved/i })).toBeDefined();
  });
});
