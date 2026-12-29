import fs from "node:fs";
import path from "node:path";

const SITE_URL = "https://colon.noorgenx.com";
const today = new Date().toISOString().slice(0, 10);

const routes = [
  "/",
  "/#dashboard",
  "/#digital-twin",
  "/#structure-3d",
  "/#bionemo",
  "/#mammal",
  "/#ising",
  "/#full-pipeline",
  "/#denovo",
  "/#repurposing",
  "/#morphorestore",
  "/#sl-resistance",
  "/#wet-lab",
  "/#evidence",
  "/#documents",
  "/#contact",
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) => `  <url>
    <loc>${SITE_URL}${r}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${r === "/" ? "1.0" : "0.8"}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;

const out = path.resolve("public", "sitemap.xml");
fs.writeFileSync(out, xml, "utf8");
console.log(`[SEO v1.1] Generated ${out} (${routes.length} URLs, ${today})`);
