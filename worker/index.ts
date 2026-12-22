import { neon } from "@neondatabase/serverless";

type Env = {
  CANDLE_DATABASE_URL: string;
  CANDLE_SITE_ORIGIN: string;
  CANDLE_SCOPE: string;
};

function json(body: { total: string } | { error: string }, status = 200) {
  return Response.json(body, { status, headers: {
    "Cache-Control": "private, no-store",
    "Referrer-Policy": "no-referrer",
    "X-Robots-Tag": "noindex, nofollow",
    "X-Content-Type-Options": "nosniff",
  } });
}

async function readToken(request: Request) {
  const limit = 256;
  if (!request.body || !/^application\/json(?:\s*;|$)/i.test(request.headers.get("content-type") ?? "") ||
      Number(request.headers.get("content-length")) > limit) return;
  const reader = request.body.getReader();
  const bytes = new Uint8Array(limit);
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (size + value.length > limit) {
        await reader.cancel();
        return;
      }
      bytes.set(value, size);
      size += value.length;
    }
    const body = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes.subarray(0, size)));
    if (body && Object.keys(body).length === 1 && typeof body.token === "string" &&
        /^[0-9a-f]{64}$/.test(body.token)) return body.token as string;
  } catch {
    return;
  } finally {
    reader.releaseLock();
  }
}

async function count(env: Env, token?: string) {
  const url = new URL(env.CANDLE_DATABASE_URL);
  const [database, role, schema] = env.CANDLE_SCOPE.split(":");
  if (!/^[a-z_][a-z0-9_]*$/.test(schema || "") || !database || !role ||
      !["postgres:", "postgresql:"].includes(url.protocol) || !url.password ||
      url.username !== role || url.pathname !== "/" + database ||
      !/^ep-[a-z0-9-]+(?:\.c-\d+)?\.us-east-1\.aws\.neon\.tech$/.test(url.hostname) ||
      (url.port && url.port !== "5432")) throw new Error("Invalid binding");

  // The Neon HTTP driver uses HTTPS. Do not forward connection options or follow redirects.
  url.search = "";
  url.hash = "";
  const sql = neon(url.href, { fetchOptions: { redirect: "manual", signal: AbortSignal.timeout(12000) } });
  // Only this identifier comes from the separately validated server binding.
  const namespace = sql.unsafe('"' + schema + '"');
  if (!token) {
    const [row] = await sql`select ${namespace}.read_total()::text as total`;
    return row?.total;
  }

  // Keep the digest format identical across hosts. The database deduplicates and
  // increments in a single transaction, even when a client retries a timed-out POST.
  const bytes = new TextEncoder().encode("memorial-candle:v1:" + token);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  const hex = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
  const [row] = await sql`select ${namespace}.light(decode(${hex}, 'hex'))::text as total`;
  return row?.total;
}

export default {
  async fetch(request: Request, env: Env) {
    const url = new URL(request.url);
    if (url.pathname !== "/api/candles") return json({ error: "closed" }, 404);
    let token: string | undefined;
    if (request.method === "POST") {
      const origin = env.CANDLE_SITE_ORIGIN;
      const site = request.headers.get("sec-fetch-site");
      if (!origin || url.protocol !== "https:" || url.origin !== origin ||
          request.headers.get("origin") !== origin || (site !== null && site !== "same-origin")) {
        return json({ error: "forbidden" }, 403);
      }
      token = await readToken(request);
      if (!token) return json({ error: "invalid" }, 400);
    } else if (request.method !== "GET") {
      return json({ error: "method" }, 405);
    }
    try {
      const total = await count(env, token);
      if (typeof total === "string" && /^(0|[1-9]\d{0,18})$/.test(total)) return json({ total });
    } catch { /* Never expose connection or query details. */ }
    return json({ error: "unavailable" }, 503);
  },
};
