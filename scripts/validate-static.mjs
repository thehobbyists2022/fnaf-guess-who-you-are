import { access, readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const html = await readFile(resolve(root, "index.html"), "utf8");
const script = await readFile(resolve(root, "script.js"), "utf8");
const errors = [];

function requirePattern(pattern, message) {
  if (!pattern.test(html)) errors.push(message);
}

requirePattern(/^\uFEFF?<!DOCTYPE html>/i, "index.html must declare HTML5 doctype");
requirePattern(/<html\s+lang="en">/i, "index.html must declare its language");
requirePattern(/<main\s+id="game-container">/i, "index.html must contain the game main landmark");
requirePattern(/role="progressbar"[^>]*aria-valuemin="1"[^>]*aria-valuemax="20"/i, "quiz progress must expose its range");

for (const match of html.matchAll(/<img\b([^>]*)>/gi)) {
  if (!/\balt="[^"]+"/i.test(match[1])) errors.push(`image is missing non-empty alt text: ${match[0]}`);
}

const references = [...html.matchAll(/\b(?:src|href)="([^"]+)"/gi)].map((match) => match[1]);
for (const reference of references) {
  if (/^(?:https?:|#|mailto:|data:)/i.test(reference)) continue;
  if (reference.startsWith("/")) {
    errors.push(`root-relative URL is incompatible with the GitHub Pages project path: ${reference}`);
    continue;
  }
  try {
    await access(resolve(root, decodeURIComponent(reference)));
  } catch {
    errors.push(`missing local reference from index.html: ${reference}`);
  }
}

const folderNames = Object.fromEntries(
  [...script.matchAll(/var\s+(F\d+)\s*=\s*"([^"]+)"/g)].map((match) => [match[1], match[2]])
);
const base = script.match(/var\s+BASE\s*=\s*"([^"]+)"/)?.[1];
if (!base) errors.push("script.js must declare the relative asset BASE");

let characterAssetCount = 0;
for (const match of script.matchAll(/folder:(F\d+),file:"([^"]+\.png)"/g)) {
  characterAssetCount += 1;
  const folder = folderNames[match[1]];
  if (!folder) {
    errors.push(`unknown character folder constant: ${match[1]}`);
    continue;
  }
  try {
    await access(resolve(root, base, folder, match[2]));
  } catch {
    errors.push(`missing character asset: ${base}${folder}${match[2]}`);
  }
}
if (characterAssetCount !== 27) errors.push(`expected 27 character declarations, found ${characterAssetCount}`);

for (const file of ["Start of the Game - Counselor Steve Raglan.png", "Ending - Jump Scare.png"]) {
  try {
    await access(resolve(root, base, file));
  } catch {
    errors.push(`missing game asset: ${base}${file}`);
  }
}

if (/\b(?:src|href)\s*=\s*["']\//.test(html) || /\bBASE\s*=\s*["']\//.test(script)) {
  errors.push("runtime assets must not use root-relative paths");
}

if (errors.length) {
  console.error(errors.map((error) => `- ${error}`).join("\n"));
  process.exitCode = 1;
} else {
  console.log(`Static validation passed (${references.length} HTML references and ${characterAssetCount} character assets checked).`);
}
