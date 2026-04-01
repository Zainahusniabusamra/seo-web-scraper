import { JSDOM } from "jsdom";
import { ExtractedPageData } from "./types";

export function extractPageData(
  html: string,
  pageURL: string
): ExtractedPageData {
  const dom = new JSDOM(html);

  const h1 = dom.window.document.querySelector("h1");
  const heading = h1 ? h1.textContent || "" : "";

  const p = dom.window.document.querySelector("p");
  const first_paragraph = p ? p.textContent || "" : "";

  const outgoing_links: string[] = [];
  dom.window.document.querySelectorAll("a").forEach((el) => {
    const href = el.getAttribute("href");
    if (href) {
      try {
        outgoing_links.push(new URL(href, pageURL).href);
      } catch {}
    }
  });

  const image_urls: string[] = [];
  dom.window.document.querySelectorAll("img").forEach((el) => {
    const src = el.getAttribute("src");
    if (src) {
      try {
        image_urls.push(new URL(src, pageURL).href);
      } catch {}
    }
  });

  return {
    url: pageURL,
    heading,
    first_paragraph,
    outgoing_links,
    image_urls,
  };
}