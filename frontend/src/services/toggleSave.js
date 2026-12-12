import axios from "axios";

async function toggleSave({ headers, slug, isSaved }) {
  try {
    // Check if auth token exists
    if (!headers || !headers.Authorization) {
      throw new Error("No auth token provided");
    }

    // Determine method based on current saved state
    const method = isSaved ? "DELETE" : "POST";

    // Make the API call
    await axios({
      method,
      url: `/api/articles/${slug}/save`,
      headers,
    });
  } catch (error) {
    // Log any errors
    console.error(error);
  }
}

export default toggleSave;
