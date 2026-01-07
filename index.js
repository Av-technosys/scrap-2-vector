import axios from "axios";
import crypto from "crypto";
import { JSDOM } from "jsdom";

const XMLData = `
<url>
<loc>https://www.avtechnosys.com/</loc>
<lastmod>2026-01-02T11:02:21.364Z</lastmod>
</url>
<url>
<loc>https://www.avtechnosys.com/about-us/</loc>
<lastmod>2026-01-02T11:02:21.364Z</lastmod>
</url>
<url>
<loc>https://www.avtechnosys.com/career/</loc>
<lastmod>2026-01-02T11:02:21.364Z</lastmod>
</url>
<url>
<loc>https://www.avtechnosys.com/contact-us/</loc>
<lastmod>2026-01-02T11:02:21.364Z</lastmod>
</url>
<url>
<loc>https://www.avtechnosys.com/hire-us/</loc>
<lastmod>2026-01-02T11:02:21.364Z</lastmod>
</url>
<url>
<loc>https://www.avtechnosys.com/blog/</loc>
<lastmod>2026-01-02T11:02:21.364Z</lastmod>
</url>
<url>
<loc>https://www.avtechnosys.com/privacy-policy/</loc>
<lastmod>2026-01-02T11:02:21.364Z</lastmod>
</url>
<url>
<loc>https://www.avtechnosys.com/terms-and-conditions/</loc>
<lastmod>2026-01-02T11:02:21.364Z</lastmod>
</url>
<url>
<loc>https://www.avtechnosys.com/digital-marketing-services/</loc>
<lastmod>2026-01-02T11:02:21.364Z</lastmod>
</url>
<url>
<loc>https://www.avtechnosys.com/website-development-services/</loc>
<lastmod>2026-01-02T11:02:21.365Z</lastmod>
</url>
<url>
<loc>https://www.avtechnosys.com/mobile-app-development/</loc>
<lastmod>2026-01-02T11:02:21.365Z</lastmod>
</url>
<url>
<loc>https://www.avtechnosys.com/no-code-software-development/</loc>
<lastmod>2026-01-02T11:02:21.365Z</lastmod>
</url>
<url>
<loc>https://www.avtechnosys.com/ai-agent-development-company/</loc>
<lastmod>2026-01-02T11:02:21.365Z</lastmod>
</url>
<url>
<loc>https://www.avtechnosys.com/it-consulting-services/</loc>
<lastmod>2026-01-02T11:02:21.365Z</lastmod>
</url>
<url>
<loc>https://www.avtechnosys.com/astrology-app-development/</loc>
<lastmod>2026-01-02T11:02:21.365Z</lastmod>
</url>
<url>
<loc>https://www.avtechnosys.com/temple-management-software/</loc>
<lastmod>2026-01-02T11:02:21.365Z</lastmod>
</url>
<url>
<loc>https://www.avtechnosys.com/fintech-app-development/</loc>
<lastmod>2026-01-02T11:02:21.365Z</lastmod>
</url>
<url>
<loc>https://www.avtechnosys.com/trading-app-development-company/</loc>
<lastmod>2026-01-02T11:02:21.365Z</lastmod>
</url>
<url>
<loc>https://www.avtechnosys.com/ai-fintech-app-development-services/</loc>
<lastmod>2026-01-02T11:02:21.365Z</lastmod>
</url>
<url>
<loc>https://www.avtechnosys.com/digital-wallet-integration-services/</loc>
<lastmod>2026-01-02T11:02:21.365Z</lastmod>
</url>
<url>
<loc>https://www.avtechnosys.com/insurance-app-development-company/</loc>
<lastmod>2026-01-02T11:02:21.365Z</lastmod>
</url>
<url>
<loc>https://www.avtechnosys.com/mobile-banking-app-company/</loc>
<lastmod>2026-01-02T11:02:21.365Z</lastmod>
</url>
<url>
<loc>https://www.avtechnosys.com/loan-lending-app-development-services/</loc>
<lastmod>2026-01-02T11:02:21.365Z</lastmod>
</url>
<url>
<loc>https://www.avtechnosys.com/lms-development-company/</loc>
<lastmod>2026-01-02T11:02:21.365Z</lastmod>
</url>
<url>
<loc>https://www.avtechnosys.com/education-app-development-company/</loc>
<lastmod>2026-01-02T11:02:21.365Z</lastmod>
</url>
<url>
<loc>https://www.avtechnosys.com/real-estate-app-development/</loc>
<lastmod>2026-01-02T11:02:21.365Z</lastmod>
</url>
<url>
<loc>https://www.avtechnosys.com/laundry-app-development/</loc>
<lastmod>2026-01-02T11:02:21.365Z</lastmod>
</url>
<url>
<loc>https://www.avtechnosys.com/doctor-on-demand-app-development/</loc>
<lastmod>2026-01-02T11:02:21.365Z</lastmod>
</url>
<url>
<loc>https://www.avtechnosys.com/beauty-salon-app-development-company/</loc>
<lastmod>2026-01-02T11:02:21.365Z</lastmod>
</url>
<url>
<loc>https://www.avtechnosys.com/event-management-app-development/</loc>
<lastmod>2026-01-02T11:02:21.365Z</lastmod>
</url>
<url>
<loc>https://www.avtechnosys.com/restaurant-app-development-company/</loc>
<lastmod>2026-01-02T11:02:21.365Z</lastmod>
</url>
<url>
<loc>https://www.avtechnosys.com/agriculture-software-development/</loc>
<lastmod>2026-01-02T11:02:21.365Z</lastmod>
</url>
<url>
<loc>https://www.avtechnosys.com/travel-app-development-company/</loc>
<lastmod>2026-01-02T11:02:21.365Z</lastmod>
</url>
<url>
<loc>https://www.avtechnosys.com/healthcare-software-development/</loc>
<lastmod>2026-01-02T11:02:21.365Z</lastmod>
</url>
<url>
<loc>https://www.avtechnosys.com/dating-app-development/</loc>
<lastmod>2026-01-02T11:02:21.365Z</lastmod>
</url>
<url>
<loc>https://www.avtechnosys.com/ecommerce-app-development/</loc>
<lastmod>2026-01-02T11:02:21.365Z</lastmod>
</url>
<url>
<loc>https://www.avtechnosys.com/pet-care-app-development-company/</loc>
<lastmod>2026-01-02T11:02:21.365Z</lastmod>
</url>
<url>
<loc>https://www.avtechnosys.com/veterinary-app-development/</loc>
<lastmod>2026-01-02T11:02:21.365Z</lastmod>
</url>
<url>
<loc>https://www.avtechnosys.com/pet-food-delivery-app-development/</loc>
<lastmod>2026-01-02T11:02:21.365Z</lastmod>
</url>
<url>
<loc>https://www.avtechnosys.com/ai-development-company/</loc>
<lastmod>2026-01-02T11:02:21.365Z</lastmod>
`;

function extractUrls(xmlString) {
  const urlRegex = /<loc>(.*?)<\/loc>/g;
  const urls = [];
  let match;

  while ((match = urlRegex.exec(xmlString)) !== null) {
    urls.push(match[1].trim());
  }

  return urls;
}

/* ================= TOKEN UTILS ================= */

function estimateTokens(text) {
  return Math.ceil(text.length / 4);
}

/* ================= FETCH ================= */

export async function fetchPageBody(url) {
  const res = await axios.get(url, {
    timeout: 15000,
    headers: { "User-Agent": "Mozilla/5.0" },
  });
  return res.data;
}

/* ================= HTML CLEAN ================= */

const ALLOWED_TAGS = ["h1", "h2", "h3", "h4", "h5", "p", "li", "a", "img"];

function extractMeaningfulContent(html) {
  const dom = new JSDOM(html);
  const document = dom.window.document;

  document
    .querySelectorAll("script, style, noscript, svg, footer, nav")
    .forEach((el) => el.remove());

  const blocks = [];

  document.querySelectorAll(ALLOWED_TAGS.join(",")).forEach((el) => {
    if (el.tagName === "IMG") {
      const alt = el.getAttribute("alt");
      if (alt && alt.length > 5) blocks.push(alt.trim());
      return;
    }

    if (el.tagName === "A") {
      const text = el.textContent.trim();
      if (text.length > 5) blocks.push(text);
      return;
    }

    const text = el.textContent.replace(/\s+/g, " ").trim();
    if (text.length > 30) blocks.push(text);
  });

  // IMPORTANT: keep newlines
  return blocks.join("\n");
}

/* ================= TEXT HYGIENE ================= */

function normalizeText(text) {
  return text
    .replace(/[ \t]+/g, " ") // keep newlines
    .replace(/View All Blogs/gi, "")
    .replace(/[\d+]{8,}/g, "") // phone numbers
    .trim();
}

function dedupeLines(text) {
  const seen = new Set();
  return text
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => {
      if (!l || seen.has(l)) return false;
      seen.add(l);
      return true;
    })
    .join("\n");
}

/* ================= CHUNKER ================= */

function chunkForEmbeddings({ url, body, maxTokens = 1000 }) {
  const chunks = [];
  let buffer = "";

  // split by line OR sentence
  const units = body.split(/\n|(?<=\.)\s+/);

  for (const unit of units) {
    const next = buffer ? buffer + " " + unit : unit;

    if (estimateTokens(next) > maxTokens) {
      if (buffer.trim()) chunks.push(buffer.trim());
      buffer = unit;
    } else {
      buffer = next;
    }
  }

  if (buffer.trim()) chunks.push(buffer.trim());

  return chunks.map((chunk, index) => ({
    id: crypto.createHash("sha1").update(`${url}-${index}`).digest("hex"),
    content: chunk,
    metadata: {
      url,
      source: "website",
      chunk: index + 1,
      body: chunk,
    },
  }));
}

/* ================= FINAL PIPELINE ================= */

export function prepareForEmbeddings(htmlBody, url, maxTokens = 1000) {
  let text = extractMeaningfulContent(htmlBody);
  text = normalizeText(text);
  text = dedupeLines(text);

  return chunkForEmbeddings({
    url,
    body: text,
    maxTokens,
  });
}

// Create Embeddings
import { Pinecone } from "@pinecone-database/pinecone";
import OpenAI from "openai";

/* ================= CONFIG ================= */

const INDEX_NAME = "developer-quickstart-js";
const DIMENSION = 3072;
const REGION = "us-east-1";
const CLOUD = "aws";

/* ================= CLIENTS ================= */
import { OPENAI_API_KEY, PINECORN } from "./env.js";

/* ================= CLIENTS ================= */

const pc = new Pinecone({
  apiKey: PINECORN,
});

const openai = new OpenAI({
  apiKey: OPENAI_API_KEY,
});

/* ================= ENSURE INDEX (SAFE) ================= */

async function ensureIndexReady() {
  const { indexes } = await pc.listIndexes();

  if (!indexes?.some((i) => i.name === INDEX_NAME)) {
    await pc.createIndex({
      name: INDEX_NAME,
      dimension: DIMENSION,
      metric: "cosine",
      spec: {
        serverless: { cloud: CLOUD, region: REGION },
      },
    });
  }

  // ⏳ WAIT UNTIL READY
  while (true) {
    try {
      await pc.describeIndex(INDEX_NAME);
      break;
    } catch (err) {
      if (err.statusCode === 404) {
        await new Promise((res) => setTimeout(res, 3000));
      } else {
        throw err;
      }
    }
  }
}

/* ================= INGEST ONE URL ================= */

async function ingestUrlToPinecone(url) {
  const index = pc.index(INDEX_NAME);

  const html = await fetchPageBody(url);
  const docs = prepareForEmbeddings(html, url, 1000);

  if (!docs.length) return { url, chunks: 0, status: "skipped" };

  const embeddingResponse = await openai.embeddings.create({
    model: "text-embedding-3-large",
    input: docs.map((d) => d.content),
  });

  const vectors = embeddingResponse.data.map((e, i) => ({
    id: docs[i].id,
    values: e.embedding,
    metadata: docs[i].metadata,
  }));

  await index.upsert(vectors);

  return { url, chunks: vectors.length, status: "ingested" };
}

/* ================= INGEST ALL URLS ================= */

async function ingestAllUrls(XMLData, concurrency = 3) {
  const urls = extractUrls(XMLData);
  const results = [];

  for (let i = 0; i < urls.length; i += concurrency) {
    const batch = urls.slice(i, i + concurrency);

    const batchResults = await Promise.all(
      batch.map(async (url) => {
        console.log("ingesting", url);
        return ingestUrlToPinecone(url);
      })
    );

    results.push(...batchResults);
  }

  return results;
}

/* ================= ENTRY POINT ================= */

(async () => {
  await ensureIndexReady(); // 🔑 REQUIRED
  await ingestAllUrls(XMLData);
  console.log("✅ ingestion complete");
})();
