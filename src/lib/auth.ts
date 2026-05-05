import browser from "webextension-polyfill";

const APP_URL = "http://localhost:3000";

export async function login() {
  const redirectUri = browser.identity.getRedirectURL();

  const url = `${APP_URL}/api/extension-auth?redirect_uri=${encodeURIComponent(
    redirectUri
  )}`;

  const responseUrl = await browser.identity.launchWebAuthFlow({
    url,
    interactive: true,
  });

  if (!responseUrl) throw new Error("Login cancelled");

  const parsed = new URL(responseUrl);
  const token = parsed.searchParams.get("token");

  if (!token) throw new Error("No token");

  await browser.storage.local.set({ token });

  return token;
}

export async function getToken() {
  const { token } = await browser.storage.local.get("token");
  return token;
}