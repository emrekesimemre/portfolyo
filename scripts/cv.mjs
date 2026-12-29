import { execFileSync } from "node:child_process";
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import {
  lawFirm,
  dictionary,
  profile,
  experience,
  degree,
  projects,
  socialLinks,
} from "../data/portfolio.ts";

const chrome =
  process.env.CHROME_PATH ||
  (process.platform === "darwin"
    ? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
    : "google-chrome");
const dir = mkdtempSync(join(tmpdir(), "portfolio-cv-"));
const escape = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const link = (url, label) => `<a href="${escape(url)}">${escape(label)}</a>`;

try {
  mkdirSync(".cv-drafts", { recursive: true });
  for (const lang of ["tr", "en"]) {
    const t = dictionary[lang];
    const stem = "Emre-Kesim-CV-" + lang.toUpperCase();
    const input = join(dir, stem + ".html");
    const output = join(dir, stem + ".pdf");
    const html = `<!doctype html><html lang="${lang}"><meta charset="utf-8"><title>${escape(profile.name)} · Frontend Developer</title>
<style>
@page {size:A4;margin:14mm 16mm}
body{margin:0;font:10pt/1.35 Arial,sans-serif;color:#192131}
h1,h2,h3,p{margin:0}
h1{font-size:26pt;letter-spacing:-1pt}
h2{font-size:13pt;border-bottom:1px solid #ccd5e3;padding-bottom:3pt;margin:14pt 0 5pt;color:#134a99}
h3{font-size:11pt;margin:7pt 0 1pt}
a{color:#134a99;text-underline-offset:2px}
address{font-style:normal;margin:6pt 0}
small,time{font-size:9pt;font-weight:400;color:#424f60}
time{float:right}
.role{font-size:13pt}
article{break-inside:avoid}
</style>
<h1>${escape(profile.name)}</h1><p class="role">Frontend Developer</p>
<address>${escape(profile.city)}, ${escape(profile.country)} · ${link("mailto:" + profile.email, profile.email)} · ${socialLinks.map((s) => link(s.url, s.label)).join(" · ")}</address>
<p>${escape(t.intro)}</p>
<h2>${t.nav[2]}</h2>
${experience
  .map((job) => {
    return `<article><h3><time>${escape(job.date[lang])}</time>${escape(job.company)}</h3>
 <p lang="en">${escape(job.role)}</p><p>${escape([job.text[lang], job.quality?.[lang]].filter(Boolean).join(" "))}</p><small>${escape(job.tools.join(" · "))}</small></article>`;
  })
  .join("")}
<h2>${lang === "tr" ? "Freelance Projeler" : "Freelance Projects"}</h2>
${projects
  .filter((p) => p.freelance && p.url && p.url !== lawFirm.url)
  .map(
    (p) =>
      `<article><h3><time>${escape(p.role[lang])}</time>${link(p.url, p.name)}</h3><p>${escape(p.summary[lang])}</p></article>`,
  )
  .join("")}
<article><h3><time>${lawFirm.date}</time>${link(lawFirm.url, lawFirm.name[lang])}</h3><p>${escape(lawFirm.summary[lang])}</p></article>
<h2>${t.stack}</h2>
<p>${escape("Next.js · React · TypeScript · JavaScript · Tailwind CSS · i18next · next-intl · Prisma · MongoDB · Firebase · Vercel")}</p>
<h2>${t.education}</h2>
<p>${escape(degree[lang])}</p>
</html>`;
    writeFileSync(input, html);
    execFileSync(
      chrome,
      [
        "--headless",
        "--disable-extensions",
        "--no-first-run",
        "--no-pdf-header-footer",
        "--user-data-dir=" + join(dir, "chrome"),
        "--print-to-pdf=" + output,
        pathToFileURL(input).href,
      ],
      { timeout: 30000, stdio: "pipe" },
    );
    const pdf = readFileSync(output);
    if (pdf.toString("latin1").match(/\/Type\s*\/Page\b/g)?.length !== 1)
      throw new Error(stem + " must fit on one page");
    writeFileSync(".cv-drafts/" + stem + ".pdf", pdf);
    console.log(stem, pdf.length);
  }
} finally {
  rmSync(dir, { recursive: true, force: true, maxRetries: 3 });
}
