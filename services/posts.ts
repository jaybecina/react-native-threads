const BASE_URL = "https://jsonplaceholder.typicode.com";

export const getPosts = async () => {
  try {
    console.log("Fetching posts...");
    console.log("Requesting URL:", `${BASE_URL}/posts`);

    const response = await fetch(`${BASE_URL}/posts`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    });

    console.log("Response status:", response.status);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log("Fetch successful, received", data.length, "posts");
    return data;
  } catch (error) {
    console.error("Fetch failed:", error);
    if (error instanceof Error) {
      console.error("Error details:", error.message);
    }
    throw error;
  }
};

export const getPost = async (id: number) => {
  try {
    const response = await fetch(`${BASE_URL}/posts/${id}`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error fetching post ${id}:`, error);
    throw error;
  }
};
