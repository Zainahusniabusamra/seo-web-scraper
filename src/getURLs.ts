// src/getURLs.ts
import { JSDOM } from "jsdom";

export function getURLsFromHTML(html: string, baseURL: string): string[] {
  const dom = new JSDOM(html);
  const elements = dom.window.document.querySelectorAll("a");
  const urls: string[] = [];

  elements.forEach((el) => {
    const href = el.getAttribute("href");
    if (!href) return;

    try {
      const absoluteURL = new URL(href, baseURL).href;
      urls.push(absoluteURL);
    } catch {
    }
  });

  return urls;
}