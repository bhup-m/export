import {
  readFile,
  writeFile,
  mkdir,
} from "node:fs/promises";

import { resolve, dirname } from "node:path";
import process from "node:process";

import { createServer, loadEnv } from "vite";

const root = process.cwd();

const dist = resolve(root, "dist");

const staticRoutes = [
  "/",
  "/about",
  "/products",
  "/farmers",
  "/quality",
  "/markets",
  "/contact",
  "/privacy-policy",
  "/terms-and-conditions",
];

function escapeHtml(value) {
  return String(value).replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[character]
  );
}

function cleanMetadata(html) {
  return html
    .replace(
      /<title\b[^>]*>[\s\S]*?<\/title>/gi,
      ""
    )
    .replace(
      /<meta\b[^>]*(?:name|property)=["'](?:description|robots|og:[^"']+|twitter:[^"']+)["'][^>]*>/gi,
      ""
    )
    .replace(
      /<link\b[^>]*rel=["']canonical["'][^>]*>/gi,
      ""
    );
}

async function generateSeo() {
  const server = await createServer({
    root,
    configFile: false,
    mode: "production",

    appType: "custom",

    server: {
      middlewareMode: true,
      hmr: false,
      watch: null,
    },

    optimizeDeps: {
      noDiscovery: true,
      include: [],
    },
  });

  try {
    const { SITE_SEO, getPageSeo } =
      await server.ssrLoadModule("/src/data/seo.js");

    const { getActiveProducts } =
      await server.ssrLoadModule(
        "/src/data/products.js"
      );

    const productRoutes = getActiveProducts().map(
      (product) => {
        if (
          !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(
            product.slug
          )
        ) {
          throw new Error(
            `Invalid product slug: ${product.slug}`
          );
        }

        return `/products/${product.slug}`;
      }
    );

    const routes = [
      ...new Set([
        ...staticRoutes,
        ...productRoutes,
      ]),
    ];

    const template = cleanMetadata(
      await readFile(
        resolve(dist, "index.html"),
        "utf8"
      )
    );

    const socialImage =
      `${SITE_SEO.url}/social-preview.jpg`;

    const organization = {
      "@context": "https://schema.org",
      "@type": "Organization",

      name: SITE_SEO.name,
      url: SITE_SEO.url,

      email: SITE_SEO.email,

      logo: `${SITE_SEO.url}/brand-logo.webp`,

      description: SITE_SEO.description,

      address: {
        "@type": "PostalAddress",
        addressLocality: "Amalner",
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
    };

    function createHtml(seo, isHome = false) {
      const title = escapeHtml(seo.title);

      const description = escapeHtml(
        seo.description
      );

      const robots = seo.indexable
        ? "index, follow"
        : "noindex, follow";

      const canonical = seo.canonical
        ? `
          <link rel="canonical"
            href="${escapeHtml(seo.canonical)}" />

          <meta property="og:url"
            content="${escapeHtml(seo.canonical)}" />
        `
        : "";

      const structuredData = isHome
        ? `
          <script type="application/ld+json">
            ${JSON.stringify(organization).replace(
              /</g,
              "\\u003c"
            )}
          </script>
        `
        : "";

      const metadata = `
        <title>${title}</title>

        <meta name="description"
          content="${description}" />

        <meta name="robots"
          content="${robots}" />

        ${canonical}

        <meta property="og:title"
          content="${title}" />

        <meta property="og:description"
          content="${description}" />

        <meta property="og:site_name"
          content="${escapeHtml(SITE_SEO.name)}" />

        <meta property="og:type"
          content="website" />

        <meta property="og:locale"
          content="${escapeHtml(SITE_SEO.locale)}" />

        <meta property="og:image"
          content="${escapeHtml(socialImage)}" />

        <meta name="twitter:card"
          content="summary_large_image" />

        <meta name="twitter:title"
          content="${title}" />

        <meta name="twitter:description"
          content="${description}" />

        <meta name="twitter:image"
          content="${escapeHtml(socialImage)}" />

        ${structuredData}
      `;

      return template.replace(
        /<\/head>/i,
        () => `${metadata}\n</head>`
      );
    }

    /* Generate route-specific HTML */

    const sitemapUrls = [];

    for (const route of routes) {
      const seo = getPageSeo(route);

      if (!seo.indexable || !seo.canonical) {
        throw new Error(
          `Missing SEO metadata for ${route}`
        );
      }

      const outputFile =
        route === "/"
          ? resolve(dist, "index.html")
          : resolve(
              dist,
              `${route.slice(1)}.html`
            );

      await mkdir(dirname(outputFile), {
        recursive: true,
      });

      await writeFile(
        outputFile,
        createHtml(seo, route === "/"),
        "utf8"
      );

      sitemapUrls.push(seo.canonical);
    }

    /* Generate sitemap */

    const sitemap = [
      '<?xml version="1.0" encoding="UTF-8"?>',

      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',

      ...sitemapUrls.map(
        (url) =>
          `  <url><loc>${escapeHtml(url)}</loc></url>`
      ),

      "</urlset>",
      "",
    ].join("\n");

    await writeFile(
      resolve(dist, "sitemap.xml"),
      sitemap,
      "utf8"
    );

    /* Generate robots.txt */

    await writeFile(
      resolve(dist, "robots.txt"),

      [
        "User-agent: *",
        "Allow: /",
        "",
        `Sitemap: ${SITE_SEO.url}/sitemap.xml`,
        "",
      ].join("\n"),

      "utf8"
    );

    /* Generate Cloudflare custom 404 */

    await writeFile(
      resolve(dist, "404.html"),
      createHtml(
        getPageSeo("/__not-found__")
      ),
      "utf8"
    );

    console.log(
      `SEO generated successfully for ${routes.length} pages.`
    );

    console.log(
      `Active products: ${productRoutes.length}`
    );
  } finally {
    await server.close();
  }
}

const env = loadEnv("production", root, "VITE_");

const publicOnly =
  (process.env.VITE_PUBLIC_ONLY ??
    env.VITE_PUBLIC_ONLY) === "true";

if (publicOnly) {
  await generateSeo();
} else {
  console.log(
    "Skipping public SEO generation for admin-enabled build."
  );
}