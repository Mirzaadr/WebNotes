# WebNotes Extension

A lightweight browser extension that extracts article content from any webpage and converts it into clean Markdown.

---

## ✨ Features

* Extract readable article content using Mozilla Readability
* Convert HTML to clean Markdown
* Works on fully rendered pages (including JavaScript-heavy sites)
* Copy or download the result instantly
* Runs locally (no external API required)

---

## 🧱 Tech Stack

* **Extension**: JavaScript (Manifest V3)
* **Extraction**: Mozilla Readability
* **Markdown Conversion**: Turndown
* **UI (planned)**: React + Tailwind CSS
* **Compatibility**: webextension-polyfill

---

## 🚀 How It Works

1. User opens a webpage
2. Clicks the extension popup
3. The extension extracts the article content from the DOM
4. Content is converted into Markdown
5. User can copy or download the result

---

## 📦 Installation (Development)

1. Clone this repository

2. Open your browser extension page:

   * Chrome / Edge: `chrome://extensions/`
   * Firefox: `about:debugging#/runtime/this-firefox`

3. Enable **Developer Mode**

4. Load the extension:

   * Chrome / Edge: Click **Load unpacked** and select the project folder
   * Firefox: Click **Load Temporary Add-on** and select `manifest.json`

---

## 📌 Notes

* This is a personal tool and not published to any extension store
* Works best on article-style pages (blogs, news, documentation)
* Some websites may not extract perfectly depending on structure

---

## 🔮 Future Improvements

* Better UI/UX with React
* Fallback to backend extraction (FastAPI)
* Image handling and downloads
* Export integrations (Notion, files, etc.)
* Cross-browser build pipeline

---

## 📄 License

MIT
