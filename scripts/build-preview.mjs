// Builds a static, private preview of the site (no server routes) that can be
// served under any path prefix. Fatma AI answers from the bundled knowledge base.
import { execSync } from "node:child_process";
import { cpSync, existsSync, readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

execSync("next build", { stdio: "inherit", env: { ...process.env, PREVIEW_EXPORT: "1" } });

const out = "preview-dist";
rmSync(out, { recursive: true, force: true });
cpSync(".next-preview", out, { recursive: true });
for (const p of ["_not-found", "404", "opengraph-image"]) rmSync(join(out, p), { recursive: true, force: true });
renameSync(join(out, "_next"), join(out, "next-static"));

const walk = (d) => readdirSync(d).flatMap((n) => (statSync(join(d, n)).isDirectory() ? walk(join(d, n)) : [join(d, n)]));
const base =
  '<script>(function(){var m=location.pathname.match(/^(.*?\\/_f\\/[^/]+\\/)/);document.write(\'<base href="\'+(m?m[1]:"/")+\'">\');})();</script>';
const meta =
  '<meta name="claude:search" content="A professional portfolio website for a software engineer, with experience, project case studies, distributed computing research, skills and a résumé, plus an AI assistant that answers recruiter questions from the portfolio. Editorial black and white design with a burgundy accent. Also called a developer portfolio or personal site."/>';

for (const f of walk(out)) {
  const name = f.split("/").pop();
  if (name.startsWith("_") || name.startsWith("__next") || name.endsWith(".woff") || name.endsWith(".txt")) {
    rmSync(f);
    continue;
  }
  if (!/\.(html|js|css)$/.test(f)) continue;
  let s = readFileSync(f, "utf8")
    .replaceAll("/_next/", "next-static/")
    .replaceAll('"/img/', '"img/')
    .replaceAll('"/resume.pdf"', '"resume.pdf"');
  if (f.endsWith(".html")) {
    s = s.replace("<head>", "<head>" + base);
    if (f === join(out, "index.html")) s = s.replace("</title>", "</title>" + meta);
  }
  writeFileSync(f, s);
}
if (!existsSync(join(out, "index.html"))) throw new Error("preview build missing index.html");
console.log("Preview written to", out);
