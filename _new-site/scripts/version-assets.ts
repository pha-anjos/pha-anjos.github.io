// Keep a newly rendered page from reusing CSS or JavaScript from an older release.
// Quarto runs this with its bundled Deno runtime, locally and in GitHub Actions.
const outputDirectory = Deno.env.get("QUARTO_PROJECT_OUTPUT_DIR") || "_site";
const assetNames = [
  "styles.css",
  "simulation-video.js",
  "video-comparison.js",
  "adhesion-animation.js",
];

const versions = new Map<string, string>();
for (const name of assetNames) {
  const content = Deno.readFileSync(`${outputDirectory}/${name}`);
  const digest = await crypto.subtle.digest("SHA-256", content);
  const version = Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, "0")
  ).join("").slice(0, 16);
  versions.set(name, version);
}

let updatedPages = 0;
for (const entry of Deno.readDirSync(outputDirectory)) {
  if (!entry.isFile || !entry.name.endsWith(".html")) continue;
  const pagePath = `${outputDirectory}/${entry.name}`;
  const original = Deno.readTextFileSync(pagePath);
  let page = original;
  for (const [name, version] of versions) {
    const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const reference = new RegExp(
      `((?:href|src)=["'])${escapedName}(?:\\?[^"'<>]*)?(["'])`,
      "g",
    );
    page = page.replace(reference, `$1${name}?v=${version}$2`);
  }
  if (page !== original) {
    Deno.writeTextFileSync(pagePath, page);
    updatedPages++;
  }
}

console.log(`Versioned CSS and JavaScript references in ${updatedPages} page(s).`);
