export type MediumArticle = {
  title: string;
  link: string;
  publishedAt: string;
  excerpt: string;
  image?: string;
};

type FeedItem = {
  title?: string;
  link?: string;
  pubDate?: string;
  content?: string;
  description?: string;
  thumbnail?: string;
};

type FeedResponse = {
  status?: string;
  message?: string;
  items?: FeedItem[];
};

const mediumFeedUrl = "https://medium.com/feed/@ayuwidyaagata";

export async function fetchMediumArticles(signal?: AbortSignal): Promise<MediumArticle[]> {
  const requestUrl = new URL("https://api.rss2json.com/v1/api.json");
  requestUrl.searchParams.set("rss_url", mediumFeedUrl);
  requestUrl.searchParams.set("count", "3");

  const response = await fetch(requestUrl, { signal: signal ?? null, cache: "no-store" });
  if (!response.ok) {
    throw new Error(`Medium feed service returned ${response.status}`);
  }

  const feed = (await response.json()) as FeedResponse;
  if (feed.status !== "ok" || !Array.isArray(feed.items)) {
    throw new Error(feed.message || "Medium feed is unavailable");
  }

  return feed.items.slice(0, 3).flatMap((item) => {
    const title = item.title?.trim();
    const link = item.link?.trim();
    if (!title || !link) return [];

    const content = item.content || item.description || "";
    const document = new DOMParser().parseFromString(content, "text/html");
    const excerpt = (document.body.textContent || "").replace(/\s+/g, " ").trim();
    const candidateImage = item.thumbnail || document.querySelector("img")?.getAttribute("src");
    let image: string | undefined;

    if (candidateImage) {
      try {
        const parsedImage = new URL(candidateImage, mediumFeedUrl);
        if (parsedImage.protocol === "https:") image = parsedImage.href;
      } catch {
        image = undefined;
      }
    }

    return [{
      title,
      link,
      publishedAt: item.pubDate || "",
      excerpt: excerpt.length > 180 ? `${excerpt.slice(0, 177).trim()}…` : excerpt,
      ...(image ? { image } : {}),
    }];
  });
}