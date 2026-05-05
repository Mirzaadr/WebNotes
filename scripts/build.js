const fs = require("fs");
const path = require("path");

const base = JSON.parse(fs.readFileSync("manifest/base.json"));
const chrome = JSON.parse(fs.readFileSync("manifest/chrome.json"));
const firefox = JSON.parse(fs.readFileSync("manifest/firefox.json"));

function merge(a, b) {
  return { ...a, ...b };
}

function build(target, extra) {
  const out = path.join("dist", target);

  fs.rmSync(out, { recursive: true, force: true });
  fs.mkdirSync(out, { recursive: true });

  const manifest = merge(base, extra);

  fs.writeFileSync(
    path.join(out, "manifest.json"),
    JSON.stringify(manifest, null, 2)
  );

  fs.cpSync("dist/tmp", out, { recursive: true });
}

build("chrome", chrome);
build("firefox", firefox);

console.log("✅ done");