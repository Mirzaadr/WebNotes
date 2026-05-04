importScripts("libs/browser-polyfill.js");

browser.runtime.onMessage.addListener(async (msg, sender) => {
  if (msg.type === "EXTRACT") {
    const [tab] = await browser.tabs.query({
      active: true,
      currentWindow: true
    });

    const response = await browser.tabs.sendMessage(tab.id, {
      type: "EXTRACT"
    });

    return response;
  }
});