//insert my projects into main html file
const fs = require("fs");
const path = require("path");

const root = process.cwd();
const out = [];
const folders = fs
  .readdirSync(root, { withFileTypes: true })
  .filter(
    (d) =>
      d.isDirectory() && !d.name.startsWith(".") && d.name !== "node_modules"
  )
  .map((d) => d.name);

for (const f of folders) {
  const indexPath = path.join(root, f, "index.html");
  if (fs.existsSync(indexPath)) {
    out.push({
      title: prettifyName(f),
      description: "",
      url: `./${f}/`,
      preview: `./${f}/index.html`,
      repo: "",
      tags: [],
    });
  }
}

fs.writeFileSync(
  path.join(root, "projects.json"),
  JSON.stringify(out, null, 2)
);
console.log("projects.json generated with", out.length, "entries");

function prettifyName(folder) {
  return folder.replace(/[-_]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}
