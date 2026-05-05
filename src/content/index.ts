import browser from "webextension-polyfill";
import { extractFromDocument } from "../lib/extraction";

browser.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg && (msg as { type: string }).type === "EXTRACT") {
    try {
      const result = extractFromDocument(document);
      sendResponse(result);
    } catch (err: any) {
      sendResponse({ error: err?.message });
    }
  }
});