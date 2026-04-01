// src/fetchHTML.ts
export async function getHTML(url: string): Promise<string | null> {
  try {
    const response = await fetch(url, {
      headers: { "User-Agent": "BootCrawler/1.0" },
    });

    if (response.status >= 400) {
      console.log(`Error: status code ${response.status}`);
      return null;
    }

    const contentType = response.headers.get("content-type");
    if (!contentType || !contentType.includes("text/html")) {
      console.log("Error: content is not HTML");
      return null;
    }

    return await response.text();
  } catch (err) {
    console.log("Error fetching page:", err);
    return null;
  }
}