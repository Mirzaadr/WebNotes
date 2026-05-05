import browser from "webextension-polyfill";
import { login } from "../lib/auth";
import { saveArticle } from "../lib/api";

browser.runtime.onMessage.addListener(async (msg: { type: string; payload?: unknown } | unknown) => {
  // if (msg && (msg as { type: string }).type === "LOGIN") {
  //   return login();
  // }

  if (msg && (msg as { type: string }).type === "EXTRACT") {
    const [tab] = await browser.tabs.query({
      active: true,
      currentWindow: true,
    });

    return browser.tabs.sendMessage(tab?.id!, { type: "EXTRACT" });
  }

  // if (msg && (msg as { type: string }).type === "SAVE_ARTICLE") {
  //   return saveArticle((msg as { payload: unknown }).payload);
  // }
});