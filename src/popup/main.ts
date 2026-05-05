import browser from "webextension-polyfill";

let current: any = null;

const authStatus = document.getElementById("auth-status")!;
const loginBtn = document.getElementById("login-btn")!;
const logoutBtn = document.getElementById("logout-btn")!;
const saveBtn = document.getElementById("save-btn")!;
const status = document.getElementById("action-status")!;

// document.getElementById("login")!.onclick = async () => {
//   await browser.runtime.sendMessage({ type: "LOGIN" });
//   alert("Logged in");
// };

document.getElementById("extract-btn")!.onclick = async () => {
  const res = await browser.runtime.sendMessage({ type: "EXTRACT" });

  if (!res) {
    alert('Extraction failed. Make sure you are on a valid article page and try again.');
    return;
  }

  if (res && (res as { error: string }).error) {
    alert((res as { error: string }).error);
    return;
  }

  current = res;
  (document.getElementById("output") as HTMLTextAreaElement).value =
    (res as { markdown: string }).markdown;
};

document.getElementById("save-btn")!.onclick = async () => {
  if (!current) return alert("Extract first");

  await browser.runtime.sendMessage({
    type: "SAVE_ARTICLE",
    payload: current,
  });

  alert("Saved");
};