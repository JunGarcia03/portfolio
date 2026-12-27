const fs = require("fs");
const path = require("path");

const registry = JSON.parse(fs.readFileSync("chatcn-registry.json", "utf-8"));
const outDir = path.join("src", "components", "ui", "chat");
fs.mkdirSync(outDir, { recursive: true });

for (const file of registry.files) {
  const filename = path.basename(file.path);
  const fullPath = path.join(outDir, filename);
  fs.writeFileSync(fullPath, file.content, "utf-8");
  console.log("Wrote", fullPath);
}