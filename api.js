const JOKE_API_URL = "https://v2.jokeapi.dev/joke/Any?type=twopart";

export const fetchRandomJoke = async () => {
  try {
    const res = await fetch(JOKE_API_URL);
    if (!res.ok) throw new Error("Failed to fetch joke");
    const data = await res.json();
    return { setup: data.setup, delivery: data.delivery };
  } catch (err) {
    console.error(err);
    return { setup: "Error loading joke", delivery: "" };
  }
};
