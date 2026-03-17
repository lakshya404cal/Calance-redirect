import * as cheerio from "cheerio";
import fs from "node:fs/promises";
import path from "node:path";
import { type Product } from "../src/data/products";

const TIMEOUT = 15000;
const CONCURRENCY = 3;

async function fetchWithTimeout(url: string): Promise<Response> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), TIMEOUT);

  try {
    return await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0",
        Accept: "text/html",
      },
      redirect: "follow",
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchWithRetry(url: string, retries = 2): Promise<Response> {
  try {
    return await fetchWithTimeout(url);
  } catch (err) {
    if (retries > 0) {
      console.log(`Retrying ${url}...`);
      return fetchWithRetry(url, retries - 1);
    }
    throw err;
  }
}

function resolveIcon(icon: string, base: string) {
  try {
    return new URL(icon, base).href;
  } catch {
    return null;
  }
}

async function getLogo(url: string): Promise<string> {
  try {
    const res = await fetchWithRetry(url);

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    const html = await res.text();
    const $ = cheerio.load(html);

    const icons: string[] = [];

    $("link").each((_, el) => {
      const rel = ($(el).attr("rel") || "").toLowerCase();
      const href = $(el).attr("href");

      if (!href) return;

      if (
        rel.includes("icon") ||
        rel.includes("shortcut") ||
        rel.includes("apple-touch")
      ) {
        const resolved = resolveIcon(href, url);
        if (resolved) icons.push(resolved);
      }
    });

    if (icons.length > 0) {
      return icons[0];
    }

    return new URL("/favicon.ico", url).href;
  } catch (e) {
    const domain = new URL(url).hostname;

    console.warn(
      `Failed to fetch logo for ${url}: ${
        e instanceof Error ? e.message : String(e)
      }`
    );

    return `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;
  }
}

async function mapWithLimit<T, R>(
  arr: T[],
  limit: number,
  fn: (item: T) => Promise<R>
): Promise<R[]> {
  const result: R[] = [];
  const executing: Promise<void>[] = [];

  for (const item of arr) {
    const p = fn(item).then((res) => {
      result.push(res);
    });

    executing.push(p);

    if (executing.length >= limit) {
      await Promise.race(executing);
      executing.splice(
        executing.findIndex((e) => e === p),
        1
      );
    }
  }

  await Promise.all(executing);

  return result;
}

export async function updateProductLogos(
  products: Product[]
): Promise<Product[]> {
  return mapWithLimit(products, CONCURRENCY, async (product) => {
    const targetUrl = product.prodUrl || product.stageUrl;

    if (!targetUrl) return product;

    console.log(`Updating logo for ${product.title} (${targetUrl})...`);

    const logoUrl = await getLogo(targetUrl);

    return {
      ...product,
      logoUrl,
    };
  });
}

(async () => {
  try {
    const productsPath = path.resolve(
      __dirname,
      "../src/data/products.json"
    );

    const productsJson = await fs.readFile(productsPath, "utf-8");
    const products: Product[] = JSON.parse(productsJson);

    const updatedProducts = await updateProductLogos(products);

    await fs.writeFile(
      productsPath,
      JSON.stringify(updatedProducts, null, 2)
    );

    console.log("Logos updated successfully.");
  } catch (err) {
    console.error("Error updating logos:", err);
    process.exit(1);
  }
})();