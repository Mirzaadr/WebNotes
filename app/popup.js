let currentMarkdown = "";
let currentTitle = "article";

function setLoading(isLoading) {
  document.getElementById("extract").disabled = isLoading;
}

document.getElementById("extract").addEventListener("click", async () => {
  setLoading(true);

  try {
    const res = await browser.runtime.sendMessage({ type: "EXTRACT" });

    if (res.error) throw new Error(res.error);

    currentMarkdown = res.markdown;
    currentTitle = res.title || "article";

    document.getElementById("output").value = currentMarkdown;
  } catch (err) {
    alert(err.message);
  } finally {
    setLoading(false);
  }
});

document.getElementById("copy").addEventListener("click", async () => {
  await navigator.clipboard.writeText(currentMarkdown);
  alert("Copied!");
});

document.getElementById("download").addEventListener("click", () => {
  const blob = new Blob([currentMarkdown], { type: "text/markdown" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = currentTitle.replace(/[^\w]/g, "_") + ".md";
  a.click();

  URL.revokeObjectURL(url);
});