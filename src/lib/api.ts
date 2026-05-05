import { getToken } from "./auth";

const APP_URL = "http://localhost:3000";

export async function saveArticle(data: any) {
  const token = await getToken();

  if (!token) throw new Error("Not logged in");

  const res = await fetch(`${APP_URL}/api/articles`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error("Save failed");

  return res.json();
}