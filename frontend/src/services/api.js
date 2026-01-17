const API_URL = "http://localhost:8000/ask";

export const sendQuery = async (question) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ question }),
  });

  if (!response.ok) {
    throw new Error("API error");
  }

  return response.json();
};
