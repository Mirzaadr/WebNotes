function fixImages(doc) {
  doc.querySelectorAll("img").forEach(img => {
    if (img.dataset.src) img.src = img.dataset.src;
    if (img.dataset.original) img.src = img.dataset.original;
  });
}

function extractArticle() {
  const cloned = document.cloneNode(true);

  fixImages(cloned);

  const reader = new Readability(cloned);
  const article = reader.parse();

  if (!article) {
    return { error: "Failed to extract article" };
  }

  if (article.textContent.length < 300) {
    return { error: "Content too short (probably failed extraction)" };
  }

  const turndownService = new TurndownService();

  const markdown = turndownService.turndown(article.content);

  return {
    title: article.title,
    markdown: markdown
  };
}

// 👇 NEW: listen for messages
browser.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type === "EXTRACT") {
    try {
      const result = extractArticle();
      sendResponse(result);
    } catch (err) {
      sendResponse({ error: err.message });
    }
  }

  return true;
});