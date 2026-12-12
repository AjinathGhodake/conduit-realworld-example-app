import toggleSave from "./toggleSave";
import axios from "axios";

vi.mock("axios");

describe("toggleSave service", () => {
  const mockHeaders = { Authorization: "Token mock-token" };
  const slug = "test-article-slug";

  afterEach(() => {
    vi.clearAllMocks();
  });

  test("sends POST request when article is not saved", async () => {
    axios.mockResolvedValue({ status: 200 });

    await toggleSave({ headers: mockHeaders, slug, isSaved: false });

    expect(axios).toHaveBeenCalledWith({
      method: "POST",
      url: `/api/articles/${slug}/save`,
      headers: mockHeaders,
    });
  });

  test("sends DELETE request when article is already saved", async () => {
    axios.mockResolvedValue({ status: 200 });

    await toggleSave({ headers: mockHeaders, slug, isSaved: true });

    expect(axios).toHaveBeenCalledWith({
      method: "DELETE",
      url: `/api/articles/${slug}/save`,
      headers: mockHeaders,
    });
  });

  test("throws error when no auth token is provided (signed-out user)", async () => {
    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    await toggleSave({ headers: {}, slug, isSaved: false });

    expect(consoleSpy).toHaveBeenCalled();
    consoleSpy.mockRestore();
  });

  test("handles network error gracefully", async () => {
    axios.mockRejectedValue(new Error("Network Error"));
    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    await toggleSave({ headers: mockHeaders, slug, isSaved: false });

    expect(consoleSpy).toHaveBeenCalled();
    consoleSpy.mockRestore();
  });
});
