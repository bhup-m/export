import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import {
  SITE_SEO,
  getPageSeo,
} from "../../data/seo";

function updateMeta(attribute, name, content) {
  let element = document.head.querySelector(
    `meta[${attribute}="${name}"]`
  );

  if (!element) {
    element = document.createElement("meta");

    element.setAttribute(attribute, name);

    document.head.appendChild(element);
  }

  element.setAttribute("content", content);
}

function updateCanonical(url) {
  let element = document.head.querySelector(
    'link[rel="canonical"]'
  );

  if (!url) {
    element?.remove();
    return;
  }

  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", "canonical");
    document.head.appendChild(element);
  }

  element.setAttribute("href", url);
}

export default function SEOManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = getPageSeo(pathname);

    const isAdmin =
      pathname === "/admin" ||
      pathname.startsWith("/admin/");

    const title =
      isAdmin &&
      import.meta.env.VITE_PUBLIC_ONLY !== "true"
        ? `Administration | ${SITE_SEO.name}`
        : seo.title;

    document.title = title;

    updateMeta(
      "name",
      "description",
      seo.description
    );

    updateMeta(
      "name",
      "robots",
      seo.indexable && !isAdmin
        ? "index, follow"
        : "noindex, follow"
    );

    updateCanonical(seo.canonical);

    /* Open Graph */

    updateMeta("property", "og:title", title);

    updateMeta(
      "property",
      "og:description",
      seo.description
    );

    updateMeta(
      "property",
      "og:site_name",
      SITE_SEO.name
    );

    updateMeta(
      "property",
      "og:type",
      "website"
    );

    updateMeta(
      "property",
      "og:locale",
      SITE_SEO.locale
    );

    if (seo.canonical) {
      updateMeta(
        "property",
        "og:url",
        seo.canonical
      );
    } else {
      document.head
        .querySelector('meta[property="og:url"]')
        ?.remove();
    }

    /* Twitter / X */

    updateMeta("name", "twitter:card", "summary_large_image");

    updateMeta("name", "twitter:title", title);

    updateMeta(
      "name",
      "twitter:description",
      seo.description
    );
  }, [pathname]);

  return null;
}